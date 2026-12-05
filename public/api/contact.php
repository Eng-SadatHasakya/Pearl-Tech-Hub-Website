<?php
/**
 * Contact and enrolment form endpoint for www.pearltechhub.com.
 *
 * 1. Checks the Cloudflare Turnstile token with the secret key (server side).
 * 2. Rejects bots (honeypot field) and bad input.
 * 3. Saves the enquiry as one JSON line in a private folder OUTSIDE the web root.
 * 4. Emails it: through the Brevo API when a key is configured, otherwise PHP mail().
 *
 * Config: api/.contact-config.php on the server only (blocked from the web by api/.htaccess):
 *   <?php return [
 *     'secret'    => '<turnstile secret>',
 *     'hostnames' => ['www.pearltechhub.com', 'pearltechhub.com'],
 *     'to'        => 'info@pearltechhub.com',
 *     'from'      => 'noreply@pearltechhub.com',
 *     'brevo_key' => '',                                  // optional
 *     'store'     => '/home/<account>/pth-enquiries',      // optional, outside public_html
 *   ];
 * Replies {"ok":true} or {"errors":[{"message":"..."}]}.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $code, string $message = ''): void {
    http_response_code($code);
    echo json_encode($code === 200 ? ['ok' => true] : ['errors' => [['message' => $message]]]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); reply(405, 'Method not allowed.'); }

$cfg = @include __DIR__ . '/.contact-config.php';
if (!is_array($cfg) || empty($cfg['secret']) || empty($cfg['to'])) {
    error_log('contact.php: missing .contact-config.php');
    reply(500, 'The form is not set up yet. Please email info@pearltechhub.com or WhatsApp +256 775 064 854.');
}

$in = $_POST;
if (!empty($in['website'])) reply(200);   // honeypot: pretend success

$token = $in['cf-turnstile-response'] ?? '';
if (!is_string($token) || $token === '' || strlen($token) > 2048) reply(403, 'Please complete the security check, then send again.');

function post_form(string $url, $fields, array $headers = []): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => is_array($fields) ? http_build_query($fields) : $fields,
        CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_HTTPHEADER => $headers,
    ]);
    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    return [$status, $body === false ? null : $body];
}

[$vs, $vbody] = post_form('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
    'secret' => $cfg['secret'], 'response' => $token, 'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
]);
$v = json_decode((string) $vbody, true);
if ($vs !== 200 || !is_array($v) || empty($v['success'])) reply(403, 'The security check failed. Please try again.');
if (!empty($cfg['hostnames']) && !in_array($v['hostname'] ?? '', $cfg['hostnames'], true)) reply(403, 'The security check failed. Please try again.');
if (($v['action'] ?? '') !== 'contact') reply(403, 'The security check failed. Please try again.');

$f = [];
foreach (['topic' => 40, 'programme' => 80, 'name' => 120, 'organisation' => 160, 'email' => 160, 'phone' => 40, 'message' => 5000] as $k => $max) {
    $val = trim((string) ($in[$k] ?? ''));
    $val = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $val);
    $f[$k] = mb_substr($val, 0, $max);
}
if ($f['name'] === '' || $f['message'] === '') reply(422, 'Please add your name and a message.');
if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) reply(422, 'Please check your email address.');

$f['received'] = gmdate('c');
$f['ip'] = $_SERVER['REMOTE_ADDR'] ?? '';

if (!empty($cfg['store'])) {
    $dir = rtrim($cfg['store'], '/');
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    @file_put_contents($dir . '/enquiries-' . gmdate('Y-m') . '.jsonl', json_encode($f, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
}

$subject = 'Website enquiry: ' . $f['topic'] . ($f['programme'] ? ' (' . $f['programme'] . ')' : '') . ' from ' . $f['name'];
$lines = [];
foreach (['topic', 'programme', 'name', 'organisation', 'email', 'phone'] as $k) if ($f[$k] !== '') $lines[] = ucfirst($k) . ': ' . $f[$k];
$text = implode("\n", $lines) . "\n\n" . $f['message'] . "\n\n-- sent from www.pearltechhub.com/contact/ at " . $f['received'];

$sent = false;
if (!empty($cfg['brevo_key'])) {
    [$bs] = post_form('https://api.brevo.com/v3/smtp/email', json_encode([
        'sender' => ['email' => $cfg['from'] ?? 'noreply@pearltechhub.com', 'name' => 'Pearl Tech Hub website'],
        'to' => [['email' => $cfg['to']]],
        'replyTo' => ['email' => $f['email'], 'name' => $f['name']],
        'subject' => $subject, 'textContent' => $text,
    ]), ['api-key: ' . $cfg['brevo_key'], 'Content-Type: application/json', 'Accept: application/json']);
    $sent = $bs >= 200 && $bs < 300;
}
if (!$sent) {
    $headers = 'From: Pearl Tech Hub website <' . ($cfg['from'] ?? 'noreply@pearltechhub.com') . ">\r\n" .
               'Reply-To: ' . str_replace(["\r", "\n"], '', $f['email']) . "\r\nContent-Type: text/plain; charset=utf-8";
    $sent = @mail($cfg['to'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $text, $headers);
}
if (!$sent && empty($cfg['store'])) reply(502, 'We could not deliver your message. Please email info@pearltechhub.com.');
reply(200);

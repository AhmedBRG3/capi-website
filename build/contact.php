<?php
// Receives the "Tell us your stage" form from /contact/ and emails it to the CAPI team.
// Runs on the GoDaddy cPanel hosting (PHP mail()). Always answers with JSON.

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const TO_EMAIL   = 'info@capi-global.com';
const FROM_EMAIL = 'no-reply@capi-global.com';
const FROM_NAME  = 'CAPI Group website';
const WAIT_SECONDS = 30;

function reply($code, $data) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

// Plain text for the email body: trimmed, limited in length, no control characters.
function clean($key, $max) {
    $v = isset($_POST[$key]) ? (string) $_POST[$key] : '';
    $v = preg_replace('/[^\P{C}\n\t]/u', '', $v);
    return mb_substr(trim($v), 0, $max);
}

// Values used in mail headers must never contain line breaks.
function one_line($v) {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Spam trap: people never see this field.
if (!empty($_POST['website'])) {
    reply(200, ['ok' => true]);
}

$name    = one_line(clean('name', 120));
$company = one_line(clean('company', 160));
$reach   = one_line(clean('reach', 160));
$country = one_line(clean('country', 40));
$stage   = one_line(clean('stage', 20));
$message = clean('message', 4000);

$countries = ['Egypt', 'Saudi Arabia', 'UAE', 'Other'];
$stages = ['starting' => 'Starting', 'running' => 'Running', 'growing' => 'Growing', 'not-sure' => 'Not sure'];

if ($name === '' || $reach === '' || $message === '') {
    reply(422, ['ok' => false, 'error' => 'Please fill in your name, a phone number or email, and a message.']);
}
if (!in_array($country, $countries, true) || !isset($stages[$stage])) {
    reply(422, ['ok' => false, 'error' => 'Please choose a country and a stage.']);
}

// One message per visitor every WAIT_SECONDS.
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
$stamp = sys_get_temp_dir() . '/capi_contact_' . md5($ip);
if (is_file($stamp) && (time() - filemtime($stamp)) < WAIT_SECONDS) {
    reply(429, ['ok' => false, 'error' => 'Please wait a moment before sending another message.']);
}
@touch($stamp);

$stageLabel = $stages[$stage];
$subject = 'Website enquiry: ' . $stageLabel . ' (' . $country . ') from ' . $name;

$body = "New message from the CAPI Group website\n"
      . "----------------------------------------\n"
      . "Name:           $name\n"
      . "Company:        " . ($company !== '' ? $company : '-') . "\n"
      . "Phone or email: $reach\n"
      . "Country:        $country\n"
      . "Stage:          $stageLabel\n\n"
      . "Message:\n$message\n";

$headers = [
    'From: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
if (filter_var($reach, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $reach;
}

$sent = @mail(
    TO_EMAIL,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    implode("\r\n", $headers),
    '-f' . FROM_EMAIL
);

if (!$sent) {
    reply(500, ['ok' => false, 'error' => '']);
}
reply(200, ['ok' => true]);

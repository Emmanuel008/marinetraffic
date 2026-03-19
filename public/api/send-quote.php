<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

// PHPMailer (installed via Composer in this folder)
$autoload = __DIR__ . '/vendor/autoload.php';
if (!file_exists($autoload)) {
  http_response_code(500);
  header('Content-Type: text/plain; charset=utf-8');
  echo "AUTLOAD ERROR: vendor/autoload.php not found in " . __DIR__;
  exit;
}
require $autoload;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function field(string $key): string {
  return isset($_POST[$key]) ? trim((string)$_POST[$key]) : '';
}

function safeFilename(string $name): string {
  $name = preg_replace('/[^\w\-. ]+/u', '_', $name);
  $name = preg_replace('/\s+/', ' ', $name);
  return trim($name) ?: 'attachment';
}

$toEmail = getenv('QUOTE_TO_EMAIL') ?: 'info@marinetraffic.co.tz';

$fullName = field('fullName');
$companyName = field('companyName');
$email = field('email');
$phone = field('phone');
$origin = field('origin');
$destination = field('destination');
$subject = field('subject');
$cargoDescription = field('cargoDescription');

// Basic required validation
if ($fullName === '' || $email === '' || $cargoDescription === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Missing required fields']);
  exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Invalid email']);
  exit;
}

$mail = new PHPMailer(true);

try {
  // SMTP config via environment variables (recommended)
  // Required: SMTP_HOST, SMTP_USER, SMTP_PASS
  // Optional: SMTP_PORT, SMTP_SECURE (tls|ssl), SMTP_FROM_EMAIL, SMTP_FROM_NAME
  $smtpHost = getenv('SMTP_HOST') ?: '';
  $smtpUser = getenv('SMTP_USER') ?: '';
  $smtpPass = getenv('SMTP_PASS') ?: '';
  $smtpPort = (int)(getenv('SMTP_PORT') ?: 587);
  $smtpSecure = getenv('SMTP_SECURE') ?: 'tls';

  if ($smtpHost === '' || $smtpUser === '' || $smtpPass === '') {
    throw new Exception('SMTP not configured');
  }

  $fromEmail = getenv('SMTP_FROM_EMAIL') ?: $smtpUser;
  $fromName = getenv('SMTP_FROM_NAME') ?: 'MarineTraffic Website';

  $mail->isSMTP();
  $mail->Host = $smtpHost;
  $mail->SMTPAuth = true;
  $mail->Username = $smtpUser;
  $mail->Password = $smtpPass;
  $mail->Port = $smtpPort;
  $mail->CharSet = 'UTF-8';
  $mail->isHTML(false);

  if ($smtpSecure === 'ssl') {
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
  } elseif ($smtpSecure === 'tls') {
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
  } else {
    // "false" or anything else means no encryption
    $mail->SMTPSecure = false;
  }

  $mail->setFrom($fromEmail, $fromName);
  $mail->addAddress($toEmail);
  $mail->addReplyTo($email, $fullName);

  $finalSubject = $subject !== '' ? ('Quote Request: ' . $subject) : 'Logistics Quote Request';
  $mail->Subject = $finalSubject;

  $lines = [];
  $lines[] = 'Logistics Quote Request';
  $lines[] = '';
  $lines[] = 'Full Name: ' . $fullName;
  if ($companyName !== '') $lines[] = 'Company Name: ' . $companyName;
  $lines[] = 'Email: ' . $email;
  if ($phone !== '') $lines[] = 'Phone: ' . $phone;
  if ($origin !== '') $lines[] = 'Origin: ' . $origin;
  if ($destination !== '') $lines[] = 'Destination: ' . $destination;
  if ($subject !== '') $lines[] = 'Subject: ' . $subject;
  $lines[] = '';
  $lines[] = 'Cargo Description:';
  $lines[] = $cargoDescription;

  // Attachments
  $attachmentMap = [
    'shippingInstruction' => 'Shipping Instruction',
    'invoicePackingList' => 'Invoice/Packing List',
    'otherDoc' => 'Other (Import/Export Permit)',
  ];

  $attachedAny = false;
  foreach ($attachmentMap as $key => $label) {
    if (!isset($_FILES[$key])) continue;
    $f = $_FILES[$key];
    if (!is_array($f) || ($f['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) continue;
    if (($f['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) continue;
    $tmp = (string)$f['tmp_name'];
    if ($tmp === '' || !is_uploaded_file($tmp)) continue;

    // Limit size (10MB each by default)
    $maxBytes = (int)(getenv('MAX_UPLOAD_BYTES') ?: (10 * 1024 * 1024));
    $size = (int)($f['size'] ?? 0);
    if ($size > $maxBytes) continue;

    $original = (string)($f['name'] ?? 'attachment');
    $name = safeFilename($original);
    $mail->addAttachment($tmp, $label . ' - ' . $name);
    $attachedAny = true;
  }

  if ($attachedAny) {
    $lines[] = '';
    $lines[] = 'Attachments: included';
  } else {
    $lines[] = '';
    $lines[] = 'Attachments: none';
  }

  $mail->Body = implode("\n", $lines);

  $mail->send();

  echo json_encode(['ok' => true]);
} catch (Exception $e) {
  http_response_code(500);
  header('Content-Type: text/plain; charset=utf-8');
  echo "MAIL ERROR: " . $e->getMessage();
}


<?php
// Road77 - receives the quote form and e-mails it to the company mailbox.
// {{MAIL_TO}} and {{MAIL_FROM}} are filled in by build.mjs from src/site.mjs.
//
// Written to run on PHP 5.5 as well as 7.x and 8.x (the hosting account is on 5.5),
// so: no type declarations, no "??", no short array constants.

$MAIL_TO      = '{{MAIL_TO}}';
$MAIL_FROM    = '{{MAIL_FROM}}';
$LANGS        = array('{{LANGS}}');
$DEFAULT_LANG = '{{DEFAULT_LANG}}';

$accept    = isset($_SERVER['HTTP_ACCEPT']) ? $_SERVER['HTTP_ACCEPT'] : '';
$wantsJson = stripos($accept, 'application/json') !== false;

/** Length limit that also works on hosts without the mbstring extension. */
function cut($v, $max)
{
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

/** Raw posted value as a string ('' if missing or not a plain string). */
function posted($key)
{
    return (isset($_POST[$key]) && is_string($_POST[$key])) ? $_POST[$key] : '';
}

/** One-line field: trimmed, no control characters (blocks header injection), length-limited. */
function line($key, $max)
{
    $v = preg_replace('/[\x00-\x1F\x7F]+/', ' ', posted($key));
    return cut(trim((string)$v), $max);
}

function finish($ok, $code, $wantsJson, $lang, $defaultLang)
{
    if ($wantsJson) {
        http_response_code($ok ? 200 : $code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(array('ok' => (bool)$ok));
        exit;
    }
    // Plain form post (no JavaScript): go back to the page, which shows the result.
    $home = ($lang === $defaultLang) ? './' : $lang . '/';
    http_response_code(303);
    header('Location: ' . $home . '?sent=' . ($ok ? '1' : '0') . '#contact');
    exit;
}

$lang = line('lang', 5);
if (!in_array($lang, $LANGS, true)) {
    $lang = $DEFAULT_LANG;
}

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
if ($method !== 'POST') {
    finish(false, 405, $wantsJson, $lang, $DEFAULT_LANG);
}

// Honeypot: real visitors never see or fill this field. Pretend it worked.
if (line('website', 200) !== '') {
    finish(true, 200, $wantsJson, $lang, $DEFAULT_LANG);
}

$name    = line('name', 100);
$company = line('company', 100);
$phone   = line('phone', 40);
$email   = line('email', 120);
$from    = line('from', 120);
$to      = line('to', 120);
$date    = line('date', 20);
$details = trim(cut(str_replace("\r", '', posted('details')), 3000));
$adr     = posted('adr') === '1';   // tick box: ADR cargo
$lift    = posted('lift') === '1';  // tick box: tail lift needed

if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    finish(false, 422, $wantsJson, $lang, $DEFAULT_LANG);
}
// The company is required: quotes are for businesses.
if ($name === '' || $company === '' || $phone === '' || $from === '' || $to === '' || $details === '') {
    finish(false, 422, $wantsJson, $lang, $DEFAULT_LANG);
}

$body = implode("\n", array(
    'Cerere de ofertă de pe road77.ro (' . strtoupper($lang) . ')',
    '',
    'Firmă:    ' . $company,
    'Contact:  ' . $name,
    'Telefon:  ' . $phone,
    'E-mail:   ' . ($email !== '' ? $email : '-'),
    '',
    'Ridicare: ' . $from,
    'Livrare:  ' . $to,
    'Data:     ' . ($date !== '' ? $date : '-'),
    '',
    'ADR:      ' . ($adr ? 'DA' : 'nu'),
    'Lift:     ' . ($lift ? 'DA' : 'nu'),
    '',
    'Detalii marfă:',
    $details,
    '',
));

$flags   = ($adr ? ' [ADR]' : '') . ($lift ? ' [LIFT]' : '');
$subject = '=?UTF-8?B?' . base64_encode('Cerere ofertă' . $flags . ': ' . $company . ', ' . $from . ' → ' . $to) . '?=';
$headers = array(
    'From: Road77 <' . $MAIL_FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
);
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$sent = @mail($MAIL_TO, $subject, $body, implode("\r\n", $headers));

// 502 (not 422) tells the page the server could not send, so it offers the e-mail fallback.
finish($sent, 502, $wantsJson, $lang, $DEFAULT_LANG);

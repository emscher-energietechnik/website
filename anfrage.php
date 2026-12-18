<?php
// Kontaktformular Emscher Energietechnik – läuft auf PHP-Hosting (z. B. Strato).
// Auf GitHub Pages wird diese Datei nicht ausgeführt; dort nutzt kontakt.js automatisch den Weg über das Mailprogramm.
declare(strict_types=1);

const EMPFAENGER = 'info@emscher-energietechnik.de';
const ABSENDER   = 'webformular@emscher-energietechnik.de';

$json = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
$en   = (($_POST['lang'] ?? '') === 'en');

function antwort(bool $ok, bool $json, bool $en): void {
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        http_response_code($ok ? 200 : 400);
        echo json_encode(['ok' => $ok]);
    } else {
        header('Location: ' . ($ok ? 'danke.html' : 'fehler.html'), true, 303);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { antwort(false, $json, $en); }

// Honeypot gegen Spam-Bots
if (!empty($_POST['website'])) { antwort(true, $json, $en); }

function feld(string $n, int $max = 300): string {
    $v = trim((string)($_POST[$n] ?? ''));
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}
function zeile(string $v): string { return trim(preg_replace('/[\n\t]+/', ' ', $v)); }

$name      = zeile(feld('name', 120));
$firma     = zeile(feld('firma', 160));
$email     = zeile(feld('email', 200));
$telefon   = zeile(feld('telefon', 60));
$standort  = zeile(feld('standort', 250));
$thema     = zeile(feld('thema', 120));
$nachricht = feld('nachricht', 6000);
$dsgvo     = !empty($_POST['dsgvo']);

if ($name === '' || $nachricht === '' || !$dsgvo || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(false, $json, $en);
}

$betreff = 'Anfrage über die Webseite: ' . ($thema !== '' ? $thema : 'Allgemein');
$text  = "Neue Anfrage über www.emscher-energietechnik.de" . ($en ? " (englische Seite)" : "") . "\n\n";
$text .= "Name: $name\nFirma: $firma\nE-Mail: $email\nTelefon: $telefon\n";
if ($standort !== '') { $text .= "Standort: $standort\n"; }
$text .= "Thema: $thema\n\n$nachricht\n\n";
$text .= "---\nEinwilligung Datenschutz: ja · Eingang: " . date('d.m.Y H:i') . "\n";

$header  = "From: Emscher Webformular <" . ABSENDER . ">\r\n";
$header .= "Reply-To: " . $email . "\r\n";
$header .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";

$ok = mail(EMPFAENGER, '=?UTF-8?B?' . base64_encode($betreff) . '?=', $text, $header, '-f' . ABSENDER);
antwort($ok, $json, $en);

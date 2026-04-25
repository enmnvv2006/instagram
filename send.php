<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
    exit;
}

$token = getenv('TELEGRAM_BOT_TOKEN') ?: '';
$chatId = getenv('TELEGRAM_CHAT_ID') ?: '';

if ($token === '' || $chatId === '') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Telegram is not configured']);
    exit;
}

$usernameFilled = !empty($data['usernameFilled']) ? 'yes' : 'no';
$passwordFilled = !empty($data['passwordFilled']) ? 'yes' : 'no';
$source = is_string($data['source'] ?? null) ? $data['source'] : 'unknown';
$timestamp = is_string($data['timestamp'] ?? null) ? $data['timestamp'] : gmdate('c');
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';

$text = implode("\n", [
    'Demo login clicked',
    'Username field filled: ' . $usernameFilled,
    'Password field filled: ' . $passwordFilled,
    'Source: ' . $source,
    'Time: ' . $timestamp,
    'IP: ' . $ip,
    '',
    'No login or password values were collected or sent.',
]);

$url = 'https://api.telegram.org/bot' . rawurlencode($token) . '/sendMessage';
$payload = http_build_query([
    'chat_id' => $chatId,
    'text' => $text,
    'disable_web_page_preview' => 'true',
], '', '&');

$options = [
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
        'content' => $payload,
        'timeout' => 10,
    ],
];

$result = file_get_contents($url, false, stream_context_create($options));

if ($result === false) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Telegram request failed']);
    exit;
}

$telegramResponse = json_decode($result, true);

if (!is_array($telegramResponse) || empty($telegramResponse['ok'])) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Telegram rejected the message']);
    exit;
}

echo json_encode(['ok' => true]);

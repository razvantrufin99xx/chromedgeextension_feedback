<?php
// save_feedback.php
// POSTs JSON payload and inserts into MySQL. Configure db.php with your credentials.

// Allow CORS from extension during development. Replace or restrict in production.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once __DIR__ . '/db.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

// sanitize/validate some fields (simple checks)
$url = isset($data['url']) ? substr($data['url'], 0, 2048) : null;
$title = isset($data['title']) ? substr($data['title'], 0, 512) : null;
$selection = isset($data['selection']) ? substr($data['selection'], 0, 2000) : null;
$feedback = isset($data['feedback']) ? substr($data['feedback'], 0, 5000) : null;
$description = isset($data['description']) ? substr($data['description'], 0, 1024) : null;
$tables_json = isset($data['tables']) ? json_encode($data['tables']) : null;

try {
    $pdo = get_pdo();
    $stmt = $pdo->prepare('INSERT INTO feedback (url, title, selection_text, description, tables_json, feedback_text, user_agent, created_at) VALUES (:url, :title, :selection, :description, :tables, :feedback, :ua, NOW())');
    $ua = isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '';
    $stmt->execute([
        ':url' => $url,
        ':title' => $title,
        ':selection' => $selection,
        ':description' => $description,
        ':tables' => $tables_json,
        ':feedback' => $feedback,
        ':ua' => $ua
    ]);
    echo json_encode(['ok' => true, 'id' => $pdo->lastInsertId()]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

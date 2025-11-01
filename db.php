<?php
// Update these constants to match your MySQL credentials
define('DB_HOST', 'localhost');
define('DB_NAME', 'feedback_db');
define('DB_USER', 'db_user');
define('DB_PASS', 'db_pass');

function get_pdo() {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $opts = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];
    return new PDO($dsn, DB_USER, DB_PASS, $opts);
}

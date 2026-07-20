<?php
declare(strict_types=1);

const API_ROOT = __DIR__;

function config(): array {
    static $config;
    if (!$config) {
        $file = API_ROOT . '/config.php';
        if (!is_file($file)) throw new RuntimeException('Backend is not configured.');
        $config = require $file;
    }
    return $config;
}

function db(): PDO {
    static $pdo;
    if (!$pdo) {
        $c = config();
        $pdo = new PDO(
            "mysql:host={$c['db_host']};dbname={$c['db_name']};charset=utf8mb4",
            $c['db_user'],
            $c['db_pass'],
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]
        );
    }
    return $pdo;
}

function json_response($data, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: no-referrer');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function input_json(): array {
    $raw = file_get_contents('php://input') ?: '';
    $data = json_decode($raw, true);
    return is_array($data) ? $data : $_POST;
}

function start_secure_session(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_name('ponnik_admin');
        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.cookie_httponly', '1');
        $https = !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off';
        session_set_cookie_params(['lifetime'=>0, 'path'=>'/', 'secure'=>$https, 'httponly'=>true, 'samesite'=>'Strict']);
        session_start();
    }
}

function require_admin(): array {
    start_secure_session();
    if (empty($_SESSION['admin'])) json_response(['ok'=>false, 'error'=>'Unauthorized'], 401);
    $now = time();
    $ua = hash('sha256', (string)($_SERVER['HTTP_USER_AGENT'] ?? ''));
    if (($now - (int)($_SESSION['last_activity'] ?? $now)) > 1800 || !hash_equals((string)($_SESSION['ua_hash'] ?? ''), $ua)) {
        $_SESSION = [];
        session_destroy();
        json_response(['ok'=>false, 'error'=>'Session expired'], 401);
    }
    $_SESSION['last_activity'] = $now;
    return $_SESSION['admin'];
}

function csrf_token(): string {
    start_secure_session();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(24));
    return $_SESSION['csrf'];
}

function verify_csrf(): void {
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!hash_equals($_SESSION['csrf'] ?? '', $token)) json_response(['ok'=>false, 'error'=>'Invalid security token'], 419);
}

function log_activity(string $action, string $resource = '', ?int $resourceId = null, array $details = []): void {
    try {
        $admin = $_SESSION['admin'] ?? [];
        $stmt = db()->prepare('INSERT INTO activity_logs (admin_id, admin_name, action, resource, resource_id, details, ip_address) VALUES (?,?,?,?,?,?,?)');
        $stmt->execute([$admin['id'] ?? null, $admin['name'] ?? 'System', $action, $resource, $resourceId, json_encode($details, JSON_UNESCAPED_UNICODE), $_SERVER['REMOTE_ADDR'] ?? '']);
    } catch (Throwable $e) {}
}

function slugify(string $text): string {
    $text = trim(mb_strtolower($text));
    $text = preg_replace('/[^\p{L}\p{N}]+/u', '-', $text) ?: '';
    return trim($text, '-') ?: ('item-' . time());
}

set_exception_handler(function(Throwable $e): void {
    error_log('[Nobopath backend] ' . $e->getMessage());
    json_response(['ok'=>false, 'error'=>'Server error'], 500);
});

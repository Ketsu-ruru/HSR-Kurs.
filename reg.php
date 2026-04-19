<?php
$host = '127.0.0.1';
$db   = 'HSR';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    die("Ошибка подключения к БД: " . $e->getMessage());
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $password_confirm = $_POST['password_confirm'] ?? '';

    $errors = [];
    
    if (strlen($username) < 2) {
        $errors[] = "Имя должно содержать минимум 2 символа";
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Некорректный формат email";
    }
    
    if (strlen($password) < 6) {
        $errors[] = "Пароль должен содержать минимум 6 символов";
    }
    
    if ($password !== $password_confirm) {
        $errors[] = "Пароли не совпадают";
    }

    if (!empty($errors)) {
        $error_msg = urlencode(implode("\n", $errors));
        header("Location: login.html?error=$error_msg&form=register");
        exit;
    }

    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    $sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    $stmt = $pdo->prepare($sql);

    try {
        $stmt->execute([$username, $email, $hashed_password]);
        header("Location: login.html?success=registered");
        exit;
    } catch (PDOException $e) {
        if ($e->errorInfo[1] == 1062) {
            header("Location: login.html?error=" . urlencode("Пользователь с таким email уже существует") . "&form=register");
        } else {
            die("Ошибка регистрации: " . $e->getMessage());
        }
    }
}
?>
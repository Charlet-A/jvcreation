<?php

include "db.php";

if(isset($_POST['signup'])){

    $name = $_POST['name'];
    $email = $_POST['email'];
    $password = $_POST['password'];

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $sql = "INSERT INTO users(name,email,password_hash)
        VALUES('$name','$email','$hashedPassword')";

    mysqli_query($conn, $sql);

    header("Location: login.php?success=1");
}

?>
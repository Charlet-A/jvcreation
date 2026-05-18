<?php

session_start();

include "db.php";

if(isset($_POST['login'])){

    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users
            WHERE email='$email'";

    $result = mysqli_query($conn, $sql);

    $user = mysqli_fetch_assoc($result);

    if($user){

        if(password_verify($password, $user['password_hash'])){

            $_SESSION['name'] = $user['name'];

            header("Location: index.html");

        } else {

            echo "Wrong Password";

        }

    } else {

        echo "User Not Found";

    }

}

?>
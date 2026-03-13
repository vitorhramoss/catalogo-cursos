<?php

$host = "localhost";
$usuario = "root";
$senha = ""; 
$banco = "Sistema_cl"; 

$conn = new mysqli($host, $usuario, $senha, $banco);

if ($conn->connect_error) {
     die("Erro na conexão: " . $conn->connect_error);
}

echo "Conexão realizada com sucesso!";

?>
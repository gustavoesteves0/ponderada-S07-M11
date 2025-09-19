<?php
// Nome do arquivo: php-app/src/index.php

// Define o cabeçalho da resposta como texto plano para clareza
header('Content-Type: text/plain');

// php-app/src/index.php
// Let's add the consume_cpu function for a complete example
function consume_cpu() {
    // Calculating a hash is a simple way to burn CPU cycles.
    hash('sha256', 'some-heavy-work-string' . rand());
}

// Increase the loop from 500,000 to 1,000,000
for ($i = 0; $i < 1000000; $i++) {
    consume_cpu();
}

// Obtém o hostname do pod, que é uma informação útil para verificar
// o balanceamento de carga entre as diferentes réplicas.
$hostname = gethostname();

// Exibe uma mensagem de sucesso junto com o hostname do pod que processou a requisição.
echo "OK!\n";
echo "Servidor: " . $hostname . "\n";

?>
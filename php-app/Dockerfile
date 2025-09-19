# php-app/Dockerfile

# --- SOLUÇÃO: Usar uma imagem base com um SO suportado (Debian 11 Bullseye) ---
FROM php:8.2-apache-bullseye

# Atualizamos a lista de pacotes e instalamos o dos2unix.
# Isso funcionará agora que estamos usando um repositório ativo.
RUN apt-get update && apt-get install -y dos2unix && apt-get clean

# Copiamos o código da aplicação
COPY src/ /var/www/html/

# Corrigimos os finais de linha para evitar erros de script
RUN dos2unix /var/www/html/index.php

# Garantimos as permissões corretas para o Apache
RUN chown -R www-data:www-data /var/www/html
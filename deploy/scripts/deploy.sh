#!/bin/bash

cd /home/leju2398/laravel-site/deploy || exit 1

git fetch origin main
git reset --hard origin/main
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache

bash /home/leju2398/laravel-site/deploy/scripts/refresh_cache.sh

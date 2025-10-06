#!/usr/bin/env bash

GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

printf "${BLUE}Clearing Laravel caches...${NC}\n"
php -d memory_limit=-1 artisan cache:clear
php -d memory_limit=-1 artisan config:clear
php -d memory_limit=-1 artisan config:cache
php -d memory_limit=-1 artisan route:clear
php -d memory_limit=-1 artisan route:cache
printf "${GREEN}✔ Laravel caches cleared.${NC}\n\n"

APP_ENV=$(grep -E '^APP_ENV=' .env | cut -d '=' -f2-)
OPCACHE_PORT=$(grep -E '^OPCACHE_PORT=' .env | cut -d '=' -f2-)

if [ "$APP_ENV" != "local" ] && [ -n "$OPCACHE_PORT" ]; then
    printf "${BLUE}Resetting OPCache via CacheTool on port $OPCACHE_PORT...${NC}\n"
    php ~/cachetool.phar opcache:reset --fcgi=127.0.0.1:$OPCACHE_PORT
    printf "${GREEN}✔ OPCache reset successfully.${NC}\n"
else
    printf "${BLUE}Skipping OPCache reset (env is local or port not set).${NC}\n"
fi

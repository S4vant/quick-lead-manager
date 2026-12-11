#!/bin/sh
set -eu

certificate_dir="/etc/letsencrypt/live/s4vant.ddns.net"
if [ -s "$certificate_dir/fullchain.pem" ] && [ -s "$certificate_dir/privkey.pem" ]; then
    cp /etc/nginx/templates/https.conf /etc/nginx/conf.d/default.conf
else
    cp /etc/nginx/templates/http.conf /etc/nginx/conf.d/default.conf
fi

exec nginx -g "daemon off;"

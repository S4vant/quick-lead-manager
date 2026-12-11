FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY http.conf /etc/nginx/templates/http.conf
COPY https.conf /etc/nginx/templates/https.conf
COPY docker-entrypoint.sh /usr/local/bin/qlm-nginx-entrypoint

RUN sed -i 's/\r$//' /usr/local/bin/qlm-nginx-entrypoint \
    && chmod +x /usr/local/bin/qlm-nginx-entrypoint

ENTRYPOINT ["/usr/local/bin/qlm-nginx-entrypoint"]

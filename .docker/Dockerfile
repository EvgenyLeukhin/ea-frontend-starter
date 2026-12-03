ARG BASE_IMAGE=gitlab.<project-name>.ru:5050/back-office/build-kit/tms-buildkit/nginx:tms-nginx-1.21.0-alpine

FROM ${BASE_IMAGE}

COPY .docker/config/nginx.conf /etc/nginx/templates/nginx.conf.template

RUN rm -rf /etc/nginx/conf.d/upstream.conf

COPY dist .

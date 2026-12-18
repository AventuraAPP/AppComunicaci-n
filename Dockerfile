# © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
FROM node:24-alpine
WORKDIR /opt/radio
COPY server.mjs package.json ./
COPY public ./public
ENV HOST=0.0.0.0 PORT=8787
USER node
EXPOSE 8787
CMD ["node","server.mjs"]

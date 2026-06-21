# Multi-stage: Node buduje produkcyjny bundle, nginx serwuje dist/.
# Brak Babela w przeglądarce i brak zależności od CDN w runtime.

# --- stage 1: build ---
FROM node:22-alpine AS build
WORKDIR /src
COPY package.json package-lock.json* ./
RUN npm ci
COPY build.mjs ./
COPY app/ ./app/
COPY img/ ./img/
RUN node build.mjs

# --- stage 2: serve ---
FROM nginx:1.27-alpine
# Domyślny port lokalnie; Cloud Run nadpisze zmienną PORT.
ENV PORT=8080
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /src/dist /usr/share/nginx/html
EXPOSE 8080

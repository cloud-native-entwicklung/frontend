# Single-Stage Build: Setzt voraus, dass 'npm run build' bereits ausgeführt wurde
FROM nginx:alpine

# Kopiere die bereits gebauten Dateien aus dem lokalen dist Ordner
COPY dist/recipes-app/browser /usr/share/nginx/html

# NGINX Konfiguration kopieren
COPY docker/resources/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

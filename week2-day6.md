# Week 2 - Day 6: NGINX Reverse Proxy with Docker Compose

## Objective
Configure NGINX as a reverse proxy for a Node.js application using Docker Compose.

## Architecture
- Client accesses the application through port 8080.
- NGINX listens on container port 80.
- NGINX forwards requests to the Node.js service at web:3001.
- Node.js is accessible internally through the Docker Compose network.
- Only NGINX publishes a port to the host.

## NGINX Configuration
The configuration is stored in nginx/default.conf.

```nginx
server {
    listen 80;

    server_name localhost;

    location / {
        proxy_pass http://web:3001;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Week 2 - Day 5: Docker Networking and Container Communication

## Objective

Understand Docker bridge networks and establish communication
between multiple containers using Docker Compose.

## 1. Inspecting Docker Networks

Inspected the existing Compose network:

sudo docker network ls

sudo docker network inspect week2-containerized-app_default

Identified the network:

- Network driver: bridge
- Subnet: 172.18.0.0/16
- Gateway: 172.18.0.1

## 2. Deploying Multiple Containers

Extended compose.yaml by introducing an NGINX service.

Services:

- web: Node.js application
- nginx: NGINX Alpine container

Both services share the automatically created
week2-containerized-app_default network.

Deployed using:

sudo docker compose up -d

Verified using:

sudo docker compose ps

nginx:
  image: nginx:alpine
  container_name: week2-nginx-service
  restart: unless-stopped

## 3. Container-to-Container Communication

Executed an HTTP request from the NGINX container
to the Node.js application:

sudo docker exec week2-nginx-service wget -qO- http://web:3001

The request successfully returned the Node.js HTML page.

This demonstrated Docker Compose internal DNS resolution
using the service name.

## 4. Network Inspection

Inspected the network again:

sudo docker network inspect week2-containerized-app_default

Observed connected containers:

- week2-compose-app: 172.18.0.2
- week2-nginx-service: 172.18.0.3

Both containers were connected to the same bridge network.

## 5. Testing Different Communication Methods

Tested direct container IP communication:

sudo docker exec week2-nginx-service wget -qO- http://172.18.0.2:3001

Tested service-name communication:

sudo docker exec week2-nginx-service wget -qO- http://web:3001

Both requests successfully returned the application HTML.

## Key Concepts Learned

- Docker bridge networking
- Docker Compose default networks
- Container-to-container communication
- Internal Docker DNS
- Service-name resolution
- Dynamic container IP addresses
- Internal versus published container ports

## Skills Practiced

- Docker network inspection
- Multi-container deployment
- Docker Compose service configuration
- Testing network connectivity
- Troubleshooting container communication

# Week 2 - Day 3: Docker Compose

## Objective
Learn how to define, deploy, manage and remove a containerized
application using Docker Compose.

## 1. Docker Compose Configuration

Created a `compose.yaml` file to define the Node.js application.

Configuration included:
- Service name: web
- Build context: current project directory
- Dockerfile: Dockerfile
- Container name: week2-compose-app
- Port mapping: 3000:3000
- Restart policy: unless-stopped

Validated the configuration using:

    sudo docker compose config

## 2. Building and Deploying

Built and started the application using:

    sudo docker compose up -d --build

Docker Compose successfully:
- Built the application image.
- Created the project network.
- Created and started the application container.

## 3. Application Verification

Checked running services:

    sudo docker compose ps

Viewed application logs:

    sudo docker compose logs

Application log confirmed:

    Server running on port 3000

Tested the application:

    curl http://localhost:3000

Tested the HTTP response:

    curl -I http://localhost:3000

Result: HTTP 200 OK.

## 4. Container Lifecycle Management

Practised the following commands:

    sudo docker compose stop
    sudo docker compose start
    sudo docker compose ps

Successfully stopped and restarted the application.

## 5. Removing the Deployment

Removed the Compose deployment using:

    sudo docker compose down

Verified that:
- The application container was removed.
- The Compose-created network was removed.
- The Docker image remained available.

## 6. Re-deployment

Recreated the application using:

    sudo docker compose up -d

Performed another HTTP test and received:

    HTTP/1.1 200 OK

## Skills Acquired

- Docker Compose fundamentals
- YAML-based service configuration
- Multi-resource container deployment
- Container lifecycle management
- Docker networking
- Application logs and troubleshooting
- HTTP application verification
- Deployment cleanup and recreation

## Outcome

Successfully deployed and managed a Node.js web application
using Docker Compose.

This exercise demonstrated how Docker Compose simplifies
container deployment and management through declarative
configuration.

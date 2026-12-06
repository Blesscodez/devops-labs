# DevOps Engineering Learning Journey

Welcome to my DevOps Engineering learning journey!

This repository documents my hands-on technical development and practical projects as I build skills in DevOps, backend engineering, Linux administration, containerisation, automation and infrastructure management.

My objective is to develop practical, demonstrable engineering skills by building, deploying, testing and documenting real applications and infrastructure.

## Learning Objectives

- Linux administration and system management
- Git and GitHub version control
- Docker and containerisation
- Docker Compose and container networking
- NGINX and reverse proxy configuration
- CI/CD automation
- Cloud computing
- Infrastructure as Code (IaC)
- Monitoring and logging
- Automation and scripting

---

# Week 1 – Linux, Git and Docker Fundamentals

## Day 1 – Environment Setup
- Prepared the Linux development environment.
- Set up Git and GitHub.
- Created the `devops-labs` repository.

## Day 2 – Linux Fundamentals
- Practised essential Linux commands.
- Worked with files and directories.
- Practised navigating the Linux filesystem.
- Managed files using terminal commands.

## Day 3 – Linux System Administration
- Practised Linux system administration commands.
- Explored system information and process management.
- Worked with permissions and system services.

## Day 4 – Git and Linux Networking

**Git and GitHub**
- Created and switched between branches.
- Practised staging and committing changes.
- Merged branches.
- Resolved Git merge conflicts.
- Created a pull request and practised code review.

**Linux Networking**
- Inspected network interfaces and IP addresses.
- Examined routing information.
- Used `ss` to inspect listening ports and network connections.
- Investigated server connectivity.

## Day 5 – Docker Installation
- Installed Docker using Ubuntu's package manager.
- Enabled and started the Docker service.
- Verified the Docker installation.
- Downloaded and ran the official `hello-world` image.
- Confirmed successful container execution.

## Day 6 – NGINX Container Deployment
- Pulled the NGINX image from Docker Hub.
- Created and ran an NGINX container.
- Configured host port `8080` to container port `80`.
- Accessed the NGINX welcome page.
- Tested the web server using `curl`.
- Practised viewing logs and inspecting containers.
- Accessed the container shell.
- Stopped and restarted the container.

## Day 7 – Documentation and Portfolio
- Updated the repository README.
- Organised practical learning evidence.
- Captured screenshots of Docker and NGINX.

---

# Week 2 – Containerised Node.js Application

## Project Overview

Built and deployed a Node.js web application using Docker, Docker Compose and NGINX.

The application runs in its own container, while NGINX acts as a reverse proxy and provides the public entry point.

**Application endpoint:** `http://localhost:8080`

## Daily Progress

### Day 1 – Node.js Application and Dockerfile
- Created a simple Node.js HTTP web application.
- Created a Dockerfile.
- Built a custom Docker image.
- Ran the application inside a Docker container.
- Tested the application using `curl`.

### Day 2 – Container Management
- Inspected running and stopped containers.
- Practised viewing container logs.
- Used Docker Inspect to examine container configuration.
- Managed container lifecycle operations.
- Monitored container resource usage with Docker Stats.
- Verified application availability using HTTP requests.

### Day 3 – Docker Compose
- Installed and configured Docker Compose.
- Defined the application service in `compose.yaml`.
- Built and launched the application using Docker Compose.
- Practised starting, stopping and removing services.
- Inspected Compose logs and service status.

### Day 4 – Environment Variables and Configuration
- Configured the application to use environment variables.
- Used `process.env.PORT` in Node.js.
- Created `.env` and `.env.example` files.
- Configured `.gitignore` to exclude environment files.
- Used Docker Compose to pass configuration into the container.

### Day 5 – Docker Networking
- Explored Docker Compose networking.
- Inspected the Compose bridge network.
- Examined container IP addresses.
- Practised container-to-container communication.
- Used Docker service discovery to communicate through service names.

### Day 6 – NGINX Reverse Proxy
- Added NGINX as a separate Compose service.
- Configured NGINX to forward requests to the Node.js service.
- Used `proxy_pass` and forwarded HTTP headers.
- Mounted the NGINX configuration as a read-only volume.
- Published NGINX on host port `8080`.
- Kept the Node.js backend internal to the Docker network.
- Validated the NGINX configuration and HTTP response.

### Day 7 – Integration and Final Verification
- Reviewed the complete project configuration.
- Aligned application port configuration across Docker files.
- Rebuilt and restarted the application.
- Verified both containers were running.
- Confirmed successful HTTP responses through NGINX.
- Verified that the backend was not directly exposed to the host.
- Reviewed environment-file protection and Git tracking.
- Prepared the project for portfolio presentation.

---

## Application Architecture

The deployment uses two Docker Compose services:

```mermaid
flowchart TD
    A["Client / Browser"] -->|"HTTP :8080"| B["NGINX Reverse Proxy"]
    B -->|"Docker network: web:3001"| C["Node.js Application"]
    C --> D["HTML Response"]
    D --> B
    B --> A

```

## Practical Evidence

### Week 1 – Docker Container
![Docker Running](screenshots/docker-running.png)

### Week 1 – NGINX Welcome Page
![NGINX Welcome](screenshots/nginx-welcome.png)

### Week 1 – NGINX HTTP Response
![NGINX HTTP Response](screenshots/nginx-http-response.png)

### Week 2 – Node.js Application Behind NGINX
![Node.js Application](screenshots/week2-nginx-node-app.png)

### Week 2 – Docker Compose Services
![Docker Compose Services](screenshots/week2-docker-compose.png)
---

## Technologies and Tools

- Ubuntu Linux
- Git and GitHub
- Node.js
- Docker
- Docker Compose
- NGINX
- YAML
- Bash

## Next Learning Goals

- Docker image optimisation
- CI/CD pipelines
- Cloud deployment
- Infrastructure as Code
- Monitoring and logging
- Kubernetes fundamentals

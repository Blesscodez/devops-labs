# Week 2 - Day 4: Environment Variables and Application Configuration

## Objective
Configure a containerized Node.js application using environment
variables and Docker Compose without hardcoding configuration values.

## 1. Application Configuration

Updated server.js to use:

PORT = process.env.PORT || 3000

This allows the application to read its port from an environment
variable, with 3000 as the default.

## 2. Environment Files

Created:

- .env: Stores local configuration (excluded from Git).
- .env.example: Provides an example configuration.
- .gitignore: Excludes .env and node_modules.

Example:

APP_PORT=3001

## 3. Docker Compose Configuration

Updated compose.yaml to use environment variable interpolation:

- Reads APP_PORT from .env.
- Passes APP_PORT into the container as PORT.
- Maps the host port to the container port.
- Retains the unless-stopped restart policy.

## 4. Build and Deployment

Rebuilt and launched the application using:

sudo docker compose up -d --build

Verified the running container using:

sudo docker compose ps

## 5. Application Testing

Tested the application with:

curl http://localhost:3001

Verified the HTTP response:

HTTP/1.1 200 OK

Checked application logs:

sudo docker compose logs

Confirmed:

Server running on port 3001

## 6. Git Security Verification

Verified that .env is excluded from Git:

git check-ignore .env

The .env.example file is committed instead of the
local .env configuration.

## Skills Practiced

- Node.js environment variables
- Docker Compose configuration
- Environment variable interpolation
- Container port mapping
- Application configuration management
- Git ignore rules and configuration security
- Container rebuilding and deployment
- HTTP application testing

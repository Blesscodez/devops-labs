# Week 2 – Day 7: Integration and Final Verification

## Objective

Complete the containerised Node.js application deployment, verify the integration between Docker Compose services and prepare the project for portfolio presentation.

## Tasks Completed

1. Reviewed the Node.js application and Docker configuration.
2. Aligned the application port to 3001 across the Docker configuration.
3. Rebuilt and restarted the application using Docker Compose.
4. Verified that both application and NGINX containers were running.
5. Tested the application through the NGINX reverse proxy.
6. Confirmed that the backend was not directly published to the host.
7. Validated the NGINX configuration.
8. Verified that the local `.env` file was ignored by Git and was not tracked.
9. Updated the project README and captured deployment screenshots.

## Final Architecture

- Client accesses the application through `localhost:8080`.
- NGINX listens on container port 80.
- NGINX forwards requests to the Node.js service at `web:3001`.
- The Node.js application runs internally on the Docker Compose network.
- The backend port is not published directly to the host.

## Verification Results

| Test | Expected result | Status |
|---|---|---|
| Docker Compose services | Both containers running | Passed |
| NGINX configuration test | Syntax is valid | Passed |
| `curl -I http://localhost:8080` | HTTP 200 OK | Passed |
| `curl -I http://localhost:3001` | Connection refused | Passed |
| `.env` Git protection | Ignored and not tracked | Passed |

## Portfolio Evidence

- `screenshots/week2-nginx-node-app.png`
- `screenshots/week2-docker-compose.png`

## Key Learning Outcomes

- Integrated multiple services using Docker Compose.
- Configured NGINX as a reverse proxy.
- Used Docker service discovery for internal communication.
- Applied environment-variable configuration.
- Protected local environment files from Git tracking.
- Verified application availability and service configuration.

## Conclusion

Week 2 is complete. I successfully built and deployed a containerised Node.js application behind an NGINX reverse proxy using Docker Compose. The deployment was tested, documented and prepared for portfolio presentation.

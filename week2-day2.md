# Week 2 - Day 2: Docker Container Management

## Objective

Learn how to manage, troubleshoot, inspect and monitor running Docker containers.

## 1. Container Logs

Used Docker logs to examine application output:

```bash
sudo docker logs week2-node-container
sudo docker logs --tail 10 week2-node-container
```

Confirmed that the Node.js application started successfully and listened on port 3000.

## 2. Container Inspection

Inspected the container's configuration and state:

```bash
sudo docker inspect week2-node-container
sudo docker inspect --format='{{.State.Status}}' week2-node-container
```

Verified:
- Container name: week2-node-container
- Image: week2-node-app:v1
- Internal IP: 172.17.0.2
- Status: running

## 3. Container Lifecycle Management

Practised stopping, starting and restarting containers:

```bash
sudo docker stop week2-node-container
sudo docker start week2-node-container
sudo docker restart week2-node-container
```

Learned the difference between manually restarting a container and Docker's automatic restart policy.

## 4. Troubleshooting

Investigated a container that had exited.

Commands used:

```bash
sudo docker ps -a
sudo docker logs week2-node-container
sudo docker inspect --format='Exit Code: {{.State.ExitCode}}' week2-node-container
```

Identified a SIGTERM signal in the logs and successfully restarted the existing container.

## 5. Resource Monitoring

Monitored container resource consumption:

```bash
sudo docker stats --no-stream week2-node-container
```

Observed:
- CPU usage: 0.00%
- Memory usage: 25.07 MiB
- Memory utilisation: 0.67%
- Processes: 19

These values represent the observed resource usage during the monitoring exercise.

## 6. Application Health Check

Verified that the application was accessible:

```bash
curl -I http://localhost:3000
```

Received:

```text
HTTP/1.1 200 OK
Content-Type: text/html
```

This confirmed that the application was responding successfully.

## Skills Practised

- Docker container lifecycle management
- Container troubleshooting
- Docker logs
- Container inspection
- Resource monitoring
- Docker networking basics
- Application health checks

## Outcome

Successfully managed and monitored a containerized Node.js application.

Learned how to investigate stopped containers, restart services, inspect container configuration and monitor resource consumption.

## Next Steps

Learn Docker Compose and use it to simplify application deployment and management.

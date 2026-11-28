# Use Node.js 18 as the base image
FROM node:18

# Set the working directory inside the container
WORKDIR /app

# Copy application files into the container
COPY package*.json ./

# Copy the application source code
COPY server.js ./

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]

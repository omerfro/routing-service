# Use a Node base image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Build the app
RUN npm run build

# Default command (can be overridden in docker-compose)
CMD ["npm", "run", "start:prod"]
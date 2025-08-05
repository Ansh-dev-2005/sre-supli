# Railway Deployment Configuration
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy server package files
COPY server/package*.json ./
RUN npm install --production

# Copy server source code
COPY server/ ./

# Expose port
EXPOSE 5000

# Start the server
CMD ["npm", "start"]

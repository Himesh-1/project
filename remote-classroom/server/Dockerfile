# Use latest Node LTS image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Install dependencies first
COPY package*.json ./
RUN npm install

# Copy all server code
COPY . .

RUN npm install
# Expose backend port
EXPOSE 5000

# Run in dev mode (hot reload if nodemon installed)
CMD ["npm", "run", "dev"]

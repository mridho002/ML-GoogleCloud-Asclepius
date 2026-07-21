FROM node:18-slim

# Install system dependencies needed by @tensorflow/tfjs-node
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files first for caching
COPY package*.json ./

# Install packages
RUN npm install --only=production

# Copy application source
COPY . .

# Set default production environment variables
ENV PORT=8080
ENV NODE_ENV=production
ENV MODEL_URL="https://storage.googleapis.com/submissionmlgc-mridho-model/model.json"
ENV PROJECT_ID="submissionmlgc-mridho"

# Expose port
EXPOSE 8080

# Start server
CMD [ "npm", "start" ]

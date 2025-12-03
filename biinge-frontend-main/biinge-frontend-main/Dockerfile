# Use an official Node runtime as the base image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json yarn.lock ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Set environment variables at runtime via your deployment platform
# ENV NEXT_PUBLIC_API_BASE_URL=https://your-backend-url.com
# ENV NEXT_PUBLIC_X_API_KEY=your-api-key


# Build the Next.js application
RUN npm run build



# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]


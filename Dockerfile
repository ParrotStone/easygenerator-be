# Use an official Node.js image as the base image
FROM node:20-alpine AS development

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# --- Production Stage ---
FROM node:20-alpine AS production

WORKDIR /app

# Only copy necessary files from the build stage
COPY --from=development /app/package*.json ./
COPY --from=development /app/node_modules ./node_modules
COPY --from=development /app/dist ./dist

# Expose the port the app runs on
EXPOSE 3000

CMD [ "node", "dist/main" ]
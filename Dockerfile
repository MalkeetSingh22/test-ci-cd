FROM node:22-alpine
# Choose the base image.
WORKDIR /App
# Creates a working directory.
COPY package*.json ./
# Copies files into the container.
RUN npm install
# Executes commands while building.
COPY . .
# RUN npx prisma generate
EXPOSE 3000
# Documents the application port.
CMD ["node", "app.js"]
# Command executed when the container starts.

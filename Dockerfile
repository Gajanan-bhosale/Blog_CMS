FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD [ "node", "app.js" ]

# FROM node:18-alpine AS builder
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY . .

# FROM node:18-alpine
# WORKDIR /app
# COPY --from=builder /app .
# EXPOSE 5000
# CMD ["npm", "start"]

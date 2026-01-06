FROM node:20-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

RUN apk add --no-cache wget

# Custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Deploy built Angular app
COPY --from=builder /app/dist/angular-conduit /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]



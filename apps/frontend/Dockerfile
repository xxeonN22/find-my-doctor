FROM node:20-alpine AS base

RUN apk add --no-cache libc6-compat && apk update

WORKDIR /app

FROM base AS builder

RUN npm install -g turbo

COPY . .

RUN turbo prune --scope=frontend --docker

FROM base AS installer

WORKDIR /app

COPY .gitignore .gitignore
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/package-lock.json ./package-lock.json

RUN npm install

COPY --from=builder /app/out/full/ .

RUN npm run build --filter=frontend...

FROM nginx:alpine

RUN mkdir -p /app/logs && chown -R nginx:nginx /app/logs

COPY apps/frontend/nginx.conf /etc/nginx/nginx.conf

COPY --from=installer /app/apps/frontend/dist /usr/share/nginx/html

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
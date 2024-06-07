FROM node:20-alpine AS base

RUN apk add --no-cache libc6-compat bash && apk update

WORKDIR /app

FROM base AS builder

RUN npm install -g turbo

COPY . .

RUN turbo prune backend --docker

FROM base AS installer

RUN apk add --no-cache libc6-compat && apk update

WORKDIR /app

COPY .gitignore .gitignore
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/package-lock.json ./package-lock.json

RUN npm install

COPY --from=builder /app/out/full/ .

COPY turbo.json turbo.json
COPY apps/backend/prisma ./prisma

RUN npx prisma generate

RUN npm run build --filter=backend...

FROM base AS runner

WORKDIR /app

RUN addgroup --system --gid 1001 expressjs && adduser --system --uid 1001 expressjs
COPY --from=installer --chown=expressjs:expressjs /app /app

USER expressjs

RUN chmod 777 /app/node_modules/.prisma/client/index.js
RUN chown expressjs:expressjs /app/node_modules/.prisma/client/schema.prisma

COPY --from=installer /app .

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy && node apps/backend/dist/index.js"]
FROM node:22-alpine AS base
RUN npm install --global pnpm@11.13.0
WORKDIR /app

FROM base AS manifests
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json ./client/
COPY server/package.json ./server/

FROM manifests AS builder
RUN pnpm install --frozen-lockfile
COPY client/ ./client/
COPY server/ ./server/
RUN pnpm build

FROM manifests AS production-deps
RUN pnpm --filter planme-server... install --prod --frozen-lockfile --ignore-scripts

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=production-deps /app/server/node_modules ./server/node_modules
COPY --from=builder /app/server/dist ./server/dist
COPY --from=builder /app/client/dist ./client/dist
USER node
EXPOSE 5001
CMD ["node", "server/dist/index.js"]

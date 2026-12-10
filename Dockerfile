FROM node:24-slim AS builder

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.26.1 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json tsconfig.json ./
COPY lib ./lib
COPY artifacts/api-server ./artifacts/api-server
COPY artifacts/shropshire-prestige ./artifacts/shropshire-prestige
COPY scripts/package.json ./scripts/package.json
COPY artifacts/mockup-sandbox/package.json ./artifacts/mockup-sandbox/package.json

RUN pnpm install --frozen-lockfile --filter . --filter @workspace/api-server... --filter @workspace/shropshire-prestige...
RUN pnpm run typecheck:libs
RUN PORT=8080 BASE_PATH=/ pnpm --filter @workspace/shropshire-prestige run build
RUN pnpm --filter @workspace/api-server run build

FROM node:24-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV SERVE_STATIC_DIR=/app/public

COPY --from=builder /app/artifacts/api-server/dist ./dist
COPY --from=builder /app/artifacts/shropshire-prestige/dist/public ./public

EXPOSE 8080

CMD ["node", "--enable-source-maps", "./dist/index.mjs"]

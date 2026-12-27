# Una sola imagen para la web, las colas y las migraciones.
FROM node:22-slim
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY packages/shared/package.json packages/shared/
COPY packages/db/package.json packages/db/
COPY packages/almacen/package.json packages/almacen/
COPY apps/web/package.json apps/web/
COPY apps/jobs/package.json apps/jobs/
RUN pnpm install --frozen-lockfile
COPY packages packages
COPY apps/web apps/web
COPY apps/jobs apps/jobs
RUN pnpm build && mkdir -p /almacen && chown -R node /almacen apps/web/.next
ENV NODE_ENV=production
USER node
CMD ["node_modules/.bin/next", "start"]

FROM node:22-bookworm-slim AS base

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

FROM base AS build

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
COPY prisma7.config.ts ./
RUN npm run prisma:generate

COPY src ./src

FROM base AS runtime-deps

COPY package*.json ./
RUN npm pkg delete devDependencies \
  && cp package-lock.json /tmp/package-lock.before.json \
  && npm install --package-lock-only --omit=peer --ignore-scripts --no-audit --no-fund \
  && node -e "const before=require('/tmp/package-lock.before.json').packages; const after=require('./package-lock.json').packages; for (const [path, entry] of Object.entries(before)) { if (after[path] && entry.version && after[path].version && entry.version !== after[path].version) throw new Error(path + ' changed from ' + entry.version + ' to ' + after[path].version); }" \
  && npm ci --omit=dev --omit=peer --ignore-scripts

FROM base AS runtime

ENV NODE_ENV=production

COPY --from=runtime-deps /app/package*.json ./
COPY --from=runtime-deps /app/node_modules ./node_modules
COPY --from=build /app/node_modules/.prisma/client ./node_modules/.prisma/client
COPY --from=build /app/src ./src

EXPOSE 8080

USER node

CMD ["npm", "start"]
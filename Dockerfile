# The static production bundle is shared by all target platforms.
FROM --platform=$BUILDPLATFORM node:24.15.0-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . ./
RUN npm run build

FROM node:24.15.0-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
COPY server.js ./

USER node
EXPOSE 13100
CMD ["node", "server.js"]

FROM node:26-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/
RUN npm install -g pnpm
RUN pnpm ci --filter @dinosoar/api
COPY apps/api apps/api
RUN pnpm --filter @dinosoar/api build
EXPOSE 8000
CMD ["node", "apps/api/dist/index.js"]

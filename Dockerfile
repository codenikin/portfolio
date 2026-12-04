
# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS prod

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

# Provide Tina credentials securely during the build
RUN --mount=type=secret,id=tina_env,target=/app/.env,required=true \
    pnpm build

ENV HOST=0.0.0.0
ENV PORT=4321

EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]

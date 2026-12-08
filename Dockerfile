FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Variáveis públicas entram no build (o chat do site depende da URL da API).
ARG NEXT_PUBLIC_OPENCLAW_API_URL=https://api-veronica.caprover.veronica-ai.com.br
ARG NEXT_PUBLIC_VERONICA_AGENT_ID
ARG NEXT_PUBLIC_PANEL_LOGIN_URL
ENV NEXT_PUBLIC_OPENCLAW_API_URL=$NEXT_PUBLIC_OPENCLAW_API_URL
ENV NEXT_PUBLIC_VERONICA_AGENT_ID=$NEXT_PUBLIC_VERONICA_AGENT_ID
ENV NEXT_PUBLIC_PANEL_LOGIN_URL=$NEXT_PUBLIC_PANEL_LOGIN_URL
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ─── Runner: só o servidor standalone ────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0

RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
RUN chown -R app:app /app
USER app

EXPOSE 3000
CMD ["node", "server.js"]

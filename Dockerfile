# syntax=docker/dockerfile:1
# ─────────────────────────────────────────────────────────────────────────────
# Production Dockerfile — 3-stage build
#   deps    → installs all node_modules (shamefully-hoisted for standalone tracer)
#   builder → compiles Next.js with standalone output
#   runner  → minimal Alpine image, only the traced runtime files
# ─────────────────────────────────────────────────────────────────────────────

ARG NODE_VERSION=22
ARG PNPM_VERSION=11.5.2

# ─── Stage 1: deps ───────────────────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine AS deps

RUN npm install -g pnpm@${PNPM_VERSION}

WORKDIR /app

# Copy manifest files first for better layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# --shamefully-hoist flattens the virtual store into node_modules so that
# Next.js standalone output tracer can correctly resolve all imported packages.
RUN pnpm install --frozen-lockfile --shamefully-hoist

# ─── Stage 2: builder ────────────────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine AS builder

RUN npm install -g pnpm@${PNPM_VERSION}

WORKDIR /app

# Bring in hoisted node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy full source (migrations, public, src, configs)
COPY . .

# Disable Next.js telemetry during build
ENV NEXT_TELEMETRY_DISABLED=1
# CI=true prevents pnpm from prompting to purge node_modules in non-TTY environments
ENV CI=true

# DATABASE_URL is not needed at build time; set a placeholder so the config
# module doesn't throw during the build-time type check phase.
ENV DATABASE_URL=postgresql://build:build@localhost:5432/build

RUN pnpm build

# ─── Stage 3: runner ─────────────────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser  --system --uid 1001 nextjs

# public/ must be world-readable (static assets served directly)
COPY --from=builder /app/public ./public

# Standalone server — owns by nextjs so it can write cache on startup
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static    ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Healthcheck — Docker will mark the container unhealthy until /api/health 200s
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]

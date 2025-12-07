FROM mcr.microsoft.com/playwright:latest
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci
COPY . .

RUN npx playwright install --with-deps || true

ENV CI=true

# Default command runs Playwright tests; override at runtime as needed
CMD ["npx", "playwright", "test"]

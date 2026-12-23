FROM node:26-bookworm-slim

WORKDIR /app/my-portfolio-app
RUN chown node:node /app/my-portfolio-app
USER node

COPY --chown=node:node ./src/my-portfolio-app/package*.json ./
RUN npm ci
COPY --chown=node:node ./src/my-portfolio-app ./

EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

FROM node:18

WORKDIR /app

COPY . .

RUN npm init -y
RUN npm install express prom-client

CMD ["node", "index.js"]
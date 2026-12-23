#!/bin/bash
set -e

docker run --rm -it \
  -p 127.0.0.1:3000:3000 \
  -v "$(pwd)/src/my-portfolio-app:/app/my-portfolio-app" \
  -v /app/my-portfolio-app/node_modules \
  my-portfolio-app

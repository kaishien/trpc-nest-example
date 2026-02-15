.PHONY: help install dev-client dev-bff build lint test check format

help:
	@echo "Targets:"
	@echo "  install     - install workspace dependencies"
	@echo "  dev         - run all in dev mode"
	@echo "  dev-client  - run client in dev mode"
	@echo "  dev-bff     - run bff in watch mode"
	@echo "  build       - build all workspace packages"
	@echo "  lint        - run lint in all workspace packages"
	@echo "  test        - run tests for bff"
	@echo "  check       - run biome checks from repo root"
	@echo "  format      - run biome with --write from repo root"

install:
	pnpm install

dev:
	pnpm run dev

dev-client:
	pnpm --filter client dev

dev-bff:
	pnpm --filter bff start:dev

build:
	pnpm -r run build

lint:
	pnpm -r run lint

test:
	pnpm --filter bff test

check:
	pnpm exec biome check .

format:
	pnpm exec biome check --write .

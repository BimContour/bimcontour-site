# Makefile BimContour — статический сайт-каталог.
#
#   make            # список целей
#   make install    # установить зависимости
#   make dev        # dev-сервер на http://localhost:4321
#   make build      # статическая сборка в dist/
#   make preview    # предпросмотр production-сборки
#   make check      # проверка типов (astro check)
#   make clean      # удалить dist/ и .astro/
#
# Требования: Node.js >= 22 и corepack (входит в Node).

PNPM    ?= corepack pnpm
ASTRO    = $(PNPM) exec astro
NODE    ?= node
PORT    ?= 4321

.DEFAULT_GOAL := help

.PHONY: help install dev build preview check clean

help:
	@echo "install — pnpm install"
	@echo "dev     — astro dev --port $(PORT)"
	@echo "build   — astro build в dist/"
	@echo "preview — astro preview --port $(PORT)"
	@echo "check   — astro check"
	@echo "clean   — удалить dist/ и .astro/"

install:
	$(PNPM) install

dev:
	$(ASTRO) dev --port $(PORT)

build:
	$(ASTRO) build

preview:
	$(ASTRO) preview --port $(PORT)

check:
	$(ASTRO) check

clean:
	@$(NODE) -e "const fs=require('fs'); for (const p of ['dist','.astro']) fs.rmSync(p,{recursive:true,force:true}); console.log('clean: dist, .astro removed')"

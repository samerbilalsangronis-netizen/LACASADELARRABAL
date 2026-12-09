#!/usr/bin/env bash
# Recrea una base local, aplica migraciones + seed y corre las pruebas.
# Uso: PGHOST=/ruta/socket PGPORT=55432 PGUSER=postgres supabase/tests/correr.sh
set -euo pipefail
cd "$(dirname "$0")/.."
P="psql -X -q -v ON_ERROR_STOP=1"
$P -d postgres -c "drop database if exists arrabal_test" -c "create database arrabal_test"
$P -d arrabal_test -f tests/stubs_supabase.sql
for m in migrations/*.sql; do $P -d arrabal_test -f "$m"; done
$P -d arrabal_test -f seed.sql
$P -d arrabal_test -t -f tests/pedidos.test.sql | sed '/^\s*$/d'

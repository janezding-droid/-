#!/bin/bash
set -eu
java -jar "${RTDB_JAR:?Set RTDB_JAR to the local emulator jar}" --host 127.0.0.1 --port 9011 > /tmp/vault-emulator.log 2>&1 &
PID=$!
trap 'kill "$PID" || true' EXIT
for i in {1..40}; do curl -s --noproxy '*' 'http://127.0.0.1:9011/.json?ns=demo-vault' >/dev/null && break; sleep .25; done
curl --noproxy '*' -fsS -X PUT -H "Authorization: Bearer owner" -d @"${RULES:-database.rules.json}" 'http://127.0.0.1:9011/.settings/rules.json?ns=demo-vault'
env -u HTTP_PROXY -u HTTPS_PROXY -u http_proxy -u https_proxy TEST_RTDB=1 node node_modules/vitest/vitest.mjs run src/tests/room.test.ts src/tests/cloud.test.ts src/tests/audit.test.ts src/tests/account.test.ts

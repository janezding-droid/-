node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5180 >/tmp/dev2 2>&1 &
PID=$!
sleep 1
node check.mjs
kill $PID

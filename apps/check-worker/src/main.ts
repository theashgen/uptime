// Keep the process alive without polling a database or dispatching checks.
const idle = setInterval(() => {}, 60_000);

function shutdown() {
  clearInterval(idle);
  console.log("check-worker stopped");
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
console.log("check-worker started (idle)");

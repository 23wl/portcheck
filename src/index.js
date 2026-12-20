import net from "node:net";

export function checkPort(port, host = "127.0.0.1", timeout = 1000) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const done = (inUse) => { if (!settled) { settled = true; socket.destroy(); resolve(inUse); } };
    socket.setTimeout(timeout);
    socket.once("connect", () => done(true));
    socket.once("timeout", () => done(false));
    socket.once("error", (e) => done(e.code !== "ECONNREFUSED" ? true : false));
    socket.connect(port, host);
  });
}

async function main(argv) {
  const port = parseInt(argv[0], 10);
  if (!port || port < 1 || port > 65535) {
    console.log("Usage: portcheck <port> [host]");
    process.exit(1);
  }
  const host = argv[1] || "127.0.0.1";
  const inUse = await checkPort(port, host);
  if (inUse) console.log(`Port ${port} on ${host}: IN USE`);
  else console.log(`Port ${port} on ${host}: free`);
  return { inUse };
}

export { main };
export default main;

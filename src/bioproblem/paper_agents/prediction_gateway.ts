import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export interface PaperMethodPredictionGateway {
  containerAddress: string;
  hostAddress: string;
  proxyToken: string;
  close(): Promise<void>;
}

export async function createPaperMethodPredictionGateway(): Promise<PaperMethodPredictionGateway> {
  const bundledPython = join(homedir(), "anaconda3", "python.exe");
  const python = process.env.BIOPROBLEM_GATEWAY_PYTHON
    ?? (process.platform === "win32" && existsSync(bundledPython) ? bundledPython : "python");
  const child = spawn(python, [fileURLToPath(new URL("./prediction_gateway.py", import.meta.url))], {
    windowsHide: true,
    stdio: ["pipe", "pipe", "pipe"],
  });
  const proxyToken = randomBytes(32).toString("base64url");
  // Provider credentials are read only by the Python host process.
  child.stdin.on("error", () => {});
  child.stderr.resume();
  let closed = false;
  const exited = new Promise<void>((resolve) => {
    child.once("exit", () => { closed = true; resolve(); });
    child.once("error", () => { closed = true; resolve(); });
  });
  const close = async (): Promise<void> => {
    if (closed) return;
    child.stdin.end();
    const timeout = setTimeout(() => child.kill(), 5_000);
    try { await exited; } finally { clearTimeout(timeout); }
  };
  let port: number;
  try {
    port = await new Promise<number>((resolve, reject) => {
      let stdout = "";
      const fail = () => reject(new Error("Could not start the host prediction gateway; check Python grpc/protobuf and private credential configuration."));
      const timer = setTimeout(fail, 15_000);
      const cleanup = () => clearTimeout(timer);
      child.once("error", () => { cleanup(); fail(); });
      child.once("exit", () => { cleanup(); fail(); });
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk: string) => {
        stdout += chunk;
        if (!stdout.includes("\n")) return;
        cleanup();
        try {
          const ready = JSON.parse(stdout.split("\n", 1)[0]) as { port?: unknown };
          if (typeof ready.port !== "number" || !Number.isInteger(ready.port) || ready.port <= 0 || ready.port > 65535) {
            fail();
          } else resolve(ready.port);
        } catch { fail(); }
      });
      child.stdin.write(`${JSON.stringify({ proxyToken })}\n`);
    });
  } catch (error) {
    await close();
    throw error;
  }
  return {
    containerAddress: `host.docker.internal:${port}`,
    hostAddress: `127.0.0.1:${port}`,
    proxyToken,
    close,
  };
}

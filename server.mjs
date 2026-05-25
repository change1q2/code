import { createServer } from "node:http";
import { dirname, extname, join } from "node:path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const execFileAsync = promisify(execFile);
const types = {
  ".html": "text/html;charset=utf-8",
  ".css": "text/css;charset=utf-8",
  ".js": "text/javascript;charset=utf-8"
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", "http://localhost");
    if (url.pathname === "/api/market") {
      const board = url.searchParams.get("board");
      if (!board) {
        response.writeHead(400, { "Content-Type": "application/json;charset=utf-8" });
        response.end(JSON.stringify({ error: "missing board" }));
        return;
      }

      const data = await fetchMarketBoard(board);
      response.writeHead(200, { "Content-Type": "application/json;charset=utf-8" });
      response.end(JSON.stringify(data));
      return;
    }

    const filePath = join(root, url.pathname === "/" ? "index.html" : url.pathname);
    const content = await readFile(filePath);
    response.writeHead(200, { "Content-Type": types[extname(filePath)] || "application/octet-stream" });
    response.end(content);
  } catch (error) {
    const isApi = (request.url || "").startsWith("/api/");
    response.writeHead(isApi ? 500 : 404, { "Content-Type": isApi ? "application/json;charset=utf-8" : "text/plain;charset=utf-8" });
    response.end(isApi ? JSON.stringify({ error: error.message }) : "not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}`);
});

async function fetchMarketBoard(board) {
  const script = `
    const board = process.argv[1];
    const pageSize = 100;
    const rows = [];
    let page = 1;
    let total = Infinity;
    while (rows.length < total) {
      const params = new URLSearchParams({
        pn: String(page),
        pz: String(pageSize),
        po: "1",
        np: "1",
        fltt: "2",
        invt: "2",
        fid: "f3",
        fs: "b:" + board,
        fields: "f12,f13,f14,f2,f3,f6"
      });
      const response = await fetch("https://push2delay.eastmoney.com/api/qt/clist/get?" + params);
      if (!response.ok) throw new Error("market api " + response.status);
      const payload = await response.json();
      const diff = payload.data?.diff || [];
      total = payload.data?.total || rows.length + diff.length;
      rows.push(...diff);
      if (!diff.length) break;
      page += 1;
    }
    console.log(JSON.stringify({ total, diff: rows }));
  `;
  const { stdout } = await execFileAsync(process.execPath, ["-e", script, board], {
    maxBuffer: 16 * 1024 * 1024,
    timeout: 30000
  });
  return JSON.parse(stdout);
}

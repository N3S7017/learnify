import { DatabaseSync } from "node:sqlite";
import worker from "./worker.js";
import { homedir } from "node:os";
import { join } from "node:path";

const sql = new DatabaseSync(process.env.LEARNIFY_DATABASE || join(homedir(), "learnify.sqlite"));
const DB = {
  prepare(query) {
    const statement = () => sql.prepare(query);
    let params = [];
    return {
      bind(...args) { params = args; return this; },
      first() { return statement().get(...params); },
      run() { return {meta:statement().run(...params)}; }
    };
  },
  async batch(items) {
    sql.exec("BEGIN");
    try {
      const results = items.map(item=>item.run());
      sql.exec("COMMIT");
      return results;
    } catch (e) { sql.exec("ROLLBACK"); throw e; }
  }
};

export async function api(req,res,next) {
  if (!req.url.startsWith("/api/")) return next();
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      if ((size += chunk.length) > 1500000) return res.writeHead(413).end();
      chunks.push(chunk);
    }
    const proto = req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    const request = new Request(proto + "://" + req.headers.host + req.url,{
      method:req.method,headers:req.headers,body:chunks.length ? Buffer.concat(chunks) : undefined
    });
    const response = await worker.fetch(request,{DB});
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(await response.text());
  } catch { res.writeHead(500).end(); }
}



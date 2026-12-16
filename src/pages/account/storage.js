let current;
let data;
let dirty = false;
let running;
let notify = () => {};
let timer;

export async function api(action, body) {
  const response = await fetch("/api/" + action, body ? {
    method: "POST", headers: {"Content-Type":"application/json"},
    body: JSON.stringify(body), keepalive: JSON.stringify(body).length < 30000
  } : {cache:"no-store"});
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

export function loadAccount(user, onStatus) {
  clearTimeout(timer);
  current = user;
  data = user?.name ? JSON.parse(user.progress) : null;
  dirty = false;
  notify = onStatus;
  notify("");
}

export const storage = {
  getItem(key) {
    if (data) return data[key] ?? null;
    return localStorage.getItem(key);
  },
  setItem(key,value) {
    if (!data) return localStorage.setItem(key,value);
    if (data[key] === value) return;
    data[key] = value;
    dirty = true;
    notify("Saving…");
    clearTimeout(timer);
    timer = setTimeout(() => flush().catch(()=>{}), 200);
  }
};

export function flush() {
  if (running) return running;
  if (!dirty) return Promise.resolve();
  running = (async () => {
    while (dirty) {
      dirty = false;
      try {
        const result = await api("save",{name:current.name,revision:current.revision,progress:data});
        current.revision = result.revision;
      } catch (e) {
        dirty = true;
        notify(e.message === "409" ? "Newer progress elsewhere. Reload before continuing." :
          e.message === "401" ? "Session expired. Sign in again." : "Save failed. Retry");
        throw e;
      }
    }
    notify("Saved");
  })().finally(()=>{ running = null; });
  return running;
}
const sync = () => flush().catch(()=>{});
window.addEventListener("online",sync);
window.addEventListener("pagehide",sync);
document.addEventListener("visibilitychange",()=>{ if (document.hidden) sync(); });

export async function credentials(name,password) {
  name = name.trim().toLowerCase();
  const encode = value => new TextEncoder().encode(value);
  const key = await crypto.subtle.importKey("raw",encode(password),"PBKDF2",false,["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name:"PBKDF2",hash:"SHA-256",salt:encode("learnify:v1:"+name),iterations:600000
  }, key, 256);
  return {name,secret:Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2,"0")).join("")};
}

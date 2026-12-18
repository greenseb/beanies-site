// Hidden way into the full site while the coming soon page is on. Not real security: the
// site is static, so this only keeps casual visitors out. Only the hash is stored here.
const PASSPHRASE_HASH = "fe41c02d5dec18b15cea225f444cc23aff6b826c668bf1df605a2bb3a6c02fea";
export const UNLOCK_KEY = "beanies-unlocked";

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function checkPassphrase(input: string) {
  return (await sha256(input.trim())) === PASSPHRASE_HASH;
}

export function isUnlocked() {
  try {
    return localStorage.getItem(UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveUnlocked() {
  try {
    localStorage.setItem(UNLOCK_KEY, "1");
  } catch {
    // Storage blocked: the site still opens for this visit
  }
}

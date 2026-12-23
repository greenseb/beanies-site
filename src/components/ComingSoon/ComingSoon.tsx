import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { assetUrl } from "../../content/assetUrl";
import { heroPhoto, logo } from "../../content/photos";
import { Page, UnlockForm } from "./ComingSoon.styles";
import type { ComingSoonProps } from "./ComingSoon.types";
import { checkPassphrase, saveUnlocked } from "./unlock";

const TAPS_TO_OPEN = 3;
const TAP_WINDOW_MS = 600;

export function ComingSoon({ onUnlock }: ComingSoonProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const taps = useRef({ count: 0, last: 0 });
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  // Warm the cache so the hero photo is already there when the site opens
  useEffect(() => {
    if (heroPhoto.src) new Image().src = assetUrl(heroPhoto.src);
  }, []);

  function onLogoClick() {
    const now = Date.now();
    taps.current.count = now - taps.current.last < TAP_WINDOW_MS ? taps.current.count + 1 : 1;
    taps.current.last = now;
    if (taps.current.count >= TAPS_TO_OPEN) setOpen(true);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (await checkPassphrase(input.current?.value ?? "")) {
      saveUnlocked();
      onUnlock();
    } else {
      setError("That's not it. Try again.");
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      setError("");
    }
  }

  return (
    <Page id="main">
      <img src={assetUrl(logo.src)} alt={logo.alt} onClick={onLogoClick} />
      <h1>coming soon</h1>
      {open && (
        <UnlockForm onSubmit={onSubmit} onKeyDown={onKeyDown}>
          <label htmlFor="passphrase">Passphrase</label>
          <input id="passphrase" ref={input} type="password" autoComplete="off" required />
          <button type="submit">Enter</button>
          <p role="status">{error}</p>
        </UnlockForm>
      )}
    </Page>
  );
}

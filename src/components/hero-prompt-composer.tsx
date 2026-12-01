"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { clientHasAuthFlag } from "@/shared/auth-flag";
import { savePending, type PendingPrompt } from "@/shared/pending-prompt";
import { routes } from "@/shared/routes";

const pagesBuild = process.env.NEXT_PUBLIC_PAGES === "1";

type HeroPromptComposerProps = {
  shotPrompt: string;
  shotIndex: number;
};

export function HeroPromptComposer({ shotPrompt, shotIndex }: HeroPromptComposerProps) {
  const promptKey = String(shotIndex);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const prompt = edits[promptKey] ?? shotPrompt;
  const [aspect, setAspect] = useState<PendingPrompt["aspect"]>("2.39:1");
  const [count, setCount] = useState(5);
  const [open, setOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => setAuthed(clientHasAuthFlag()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function go(preview: boolean) {
    const text = prompt.trim();
    if (text.length < 12) return;
    savePending({ prompt: text, aspect, count });
    if (preview || authed) {
      router.push(`${routes.app}?autorun=1`);
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <form
        className="composer composer-dock"
        onSubmit={(event) => {
          event.preventDefault();
          go(false);
        }}
      >
        <label>
          Describe your scene
          <textarea
            value={prompt}
            onChange={(event) => setEdits((prev) => ({ ...prev, [promptKey]: event.target.value }))}
            minLength={12}
            maxLength={2000}
            required
          />
        </label>
        <details className="composer-more">
          <summary>More options</summary>
          <div className="composer-row">
            <label>
              Aspect
              <select value={aspect} onChange={(event) => setAspect(event.target.value as PendingPrompt["aspect"])}>
                <option>2.39:1</option>
                <option>16:9</option>
                <option>9:16</option>
              </select>
            </label>
            <label>
              Shots
              <select value={count} onChange={(event) => setCount(Number(event.target.value))}>
                <option value={4}>4</option>
                <option value={5}>5</option>
                <option value={6}>6</option>
              </select>
            </label>
          </div>
        </details>
        <div className="composer-row">
          <button className="btn" type="submit">
            Start in studio
          </button>
          {pagesBuild ? (
            <button className="btn-ghost" type="button" onClick={() => go(true)}>
              Preview run
            </button>
          ) : null}
        </div>
      </form>
      {open ? (
        <div className="modal-back" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gate-title"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="kicker">Sign in</p>
            <h2 id="gate-title">Run this scene in the studio</h2>
            <p className="muted">Your prompt stays on this browser until you connect an account.</p>
            <AuthForm mode="signup" next={routes.onboarding} />
            <button className="btn-ghost" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
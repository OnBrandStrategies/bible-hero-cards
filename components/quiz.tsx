"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HeroMark } from "@/components/hero-mark";
import { track } from "@/components/pixel";
import {
  AGE_LABELS,
  AGE_RANGES,
  STYLE_LABELS,
  VIRTUE_LABELS,
  VIRTUES,
  type AgeRange,
  type CardStyle,
  type HeroId,
  type Virtue,
} from "@/lib/types";

type HeroChoice = { id: HeroId; name: string; epithet: string };

const STEPS = 6;

export function Quiz({ heroes }: { heroes: HeroChoice[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState<AgeRange | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [hero, setHero] = useState<HeroId | null>(null);
  const [virtues, setVirtues] = useState<Virtue[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    track("QuizStart", undefined, true);
  }, []);

  function toggleVirtue(virtue: Virtue) {
    setVirtues((current) => {
      if (current.includes(virtue)) return current.filter((item) => item !== virtue);
      if (current.length >= 3) return current;
      return [...current, virtue];
    });
  }

  async function onPhoto(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5_000_000) {
      setError("Use a JPG, PNG, or WebP under 5 MB.");
      return;
    }
    const data = await fileToDataUrl(file);
    setPhoto(data);
    setError(null);
  }

  async function finish(nextStyle: CardStyle) {
    setError(null);
    if (!age || !hero || virtues.length === 0) return;
    setBusy(true);
    try {
      const response = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childName: name.trim(),
          ageRange: age,
          heroId: hero,
          virtues,
          cardStyle: nextStyle,
          ...(photo ? { photoDataUrl: photo } : {}),
        }),
      });
      const payload = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !payload.id) {
        setError(payload.error ?? "Could not make the card.");
        setBusy(false);
        return;
      }
      router.push(`/preview/${payload.id}`);
    } catch {
      setError("Could not make the card. Check the connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div className="quiz">
      <div className="progress" aria-hidden="true">
        {Array.from({ length: STEPS }, (_, index) => (
          <span key={index} className={index <= step ? "on" : ""} />
        ))}
      </div>
      <p className="kicker">{step + 1} / {STEPS}</p>

      {step === 0 && (
        <>
          <h1 className="question">What is their first name?</h1>
          <p className="muted">This is the name printed on the card.</p>
          <input
            className="field"
            aria-label="First name"
            autoComplete="given-name"
            value={name}
            maxLength={40}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && name.trim()) setStep(1);
            }}
          />
          <div className="row">
            <button className="btn full" type="button" disabled={!name.trim()} onClick={() => setStep(1)}>
              Continue
            </button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h1 className="question">How old are they?</h1>
          <div className="choices">
            {AGE_RANGES.map((range) => (
              <button
                key={range}
                type="button"
                className="choice"
                onClick={() => {
                  setAge(range);
                  setStep(2);
                }}
              >
                {AGE_LABELS[range]}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h1 className="question">Add a photo?</h1>
          <p className="muted">Optional. The original stays private. You can skip this.</p>
          {photo && <img className="photo-preview" alt="" src={photo} />}
          <div className="choices">
            <label className="choice">
              Choose a photo
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={(event) => onPhoto(event.target.files?.[0])}
              />
            </label>
            <button type="button" className="choice" onClick={() => setStep(3)}>
              {photo ? "Use this photo" : "Skip the photo"}
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h1 className="question">Which hero do they love?</h1>
          <div className="choices">
            {heroes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="choice hero-choice"
                onClick={() => {
                  setHero(item.id);
                  setStep(4);
                }}
              >
                <HeroMark id={item.id} />
                <span>
                  {item.name}
                  <small>{item.epithet}</small>
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 4 && (
        <>
          <h1 className="question">What should we celebrate?</h1>
          <p className="muted">Pick one to three. These shape the story strengths on the card.</p>
          <div className="choices">
            {VIRTUES.map((virtue) => (
              <button
                key={virtue}
                type="button"
                className={`choice${virtues.includes(virtue) ? " selected" : ""}`}
                onClick={() => toggleVirtue(virtue)}
                aria-pressed={virtues.includes(virtue)}
              >
                {VIRTUE_LABELS[virtue]}
              </button>
            ))}
          </div>
          <div className="row">
            <button className="btn full" type="button" disabled={virtues.length === 0} onClick={() => setStep(5)}>
              Continue
            </button>
          </div>
        </>
      )}

      {step === 5 && (
        <>
          <h1 className="question">Pick a card style</h1>
          <div className="choices">
            {(Object.keys(STYLE_LABELS) as CardStyle[]).map((item) => (
              <button key={item} type="button" className="choice" disabled={busy} onClick={() => finish(item)}>
                {STYLE_LABELS[item].name}
                <small>{STYLE_LABELS[item].note}</small>
              </button>
            ))}
          </div>
          {busy && <p>Painting their card…</p>}
        </>
      )}

      {error && <p className="error">{error}</p>}
      {step > 0 && !busy && (
        <p className="back-row">
          <button className="linkish" type="button" onClick={() => setStep((value) => value - 1)}>
            Back
          </button>
        </p>
      )}
    </div>
  );
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that photo."));
    reader.readAsDataURL(file);
  });
}

"use client";

import { useId, useRef, useState } from "react";
import type { LandingCopy } from "@/content/landing";
import { healthOf, healthState, LIQUIDATION_HEALTH, maxLoan, TIERS } from "@/lib/health";
import { NUMBER_LOCALE, type Lang } from "@/lib/langs";
import { track } from "@/lib/track";

const COLLATERAL = 100_000;
const START = { tier: 2, loan: 60_000, drop: 0 } as const;
const LOAN_STEP = 1_000;
const MAX_DROP = 40;
/** El limite queda al centro de la barra. */
const METER_MAX = LIQUIDATION_HEALTH * 2;

interface SliderProps {
  label: string;
  value: number;
  max: number;
  step: number;
  text: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}

function Slider({ label, value, max, step, text, disabled, onChange }: SliderProps) {
  const id = useId();
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{text}</output>
      <input
        id={id}
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={text}
        style={{ "--fill": `${max > 0 ? (value / max) * 100 : 0}%` } as React.CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

/** El limite por prestatario y la salud del prestamo, con la cuenta del contrato. */
export function Simulator({ copy, lang }: { copy: LandingCopy["limit"]; lang: Lang }) {
  const name = useId();
  const [tier, setTier] = useState<number>(START.tier);
  const [asked, setAsked] = useState<number>(START.loan);
  const [drop, setDrop] = useState<number>(START.drop);
  const counted = useRef(false);

  const { ltvBps } = TIERS[tier];
  const max = maxLoan(COLLATERAL, ltvBps);
  const loan = Math.min(asked, max);
  const health = healthOf({ collateral: COLLATERAL, dropPct: drop, ltvBps, debt: loan });
  const state = healthState(health);
  const number = (value: number) => new Intl.NumberFormat(NUMBER_LOCALE[lang]).format(value);
  const percent = lang === "es" ? `${drop} %` : `${drop}%`;

  const use = (change: () => void) => {
    change();
    if (counted.current) return;
    counted.current = true;
    track("simulator");
  };

  return (
    <div className="simulator">
      <p className="example">{copy.example}</p>
      <div className="controls">
        <fieldset>
          <legend>{copy.score}</legend>
          {copy.tiers.map((option, i) => (
            <label key={option.range} className="tier" data-tier={i}>
              <input
                type="radio"
                name={name}
                checked={i === tier}
                onChange={() => use(() => setTier(i))}
              />
              <span>{option.range}</span>
              <b>{option.limit}</b>
              {i === tier && <em>{copy.active}</em>}
            </label>
          ))}
        </fieldset>
        <Slider
          label={copy.loan}
          value={loan}
          max={max}
          step={LOAN_STEP}
          disabled={max === 0}
          text={`US$ ${number(loan)} ${copy.of} ${number(max)}`}
          onChange={(value) => use(() => setAsked(value))}
        />
        <Slider
          label={copy.drop}
          value={drop}
          max={MAX_DROP}
          step={1}
          text={percent}
          onChange={(value) => use(() => setDrop(value))}
        />
      </div>
      <div className="result" data-state={state}>
        <p className="health">
          <b>{health === null ? "—" : number(health)}</b>
          <span>{copy.health}</span>
        </p>
        <div className="meter" aria-hidden="true">
          <i style={{ inlineSize: `${(Math.min(health ?? 0, METER_MAX) / METER_MAX) * 100}%` }} />
          <span>{copy.limitMark}</span>
        </div>
        <p className="state" role="status">
          <i aria-hidden="true" />
          {copy.states[state]}
        </p>
      </div>
    </div>
  );
}

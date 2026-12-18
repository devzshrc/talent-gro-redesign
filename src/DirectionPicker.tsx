import { pressFeedback } from "./lib/pressFeedback";
import { TextMorph } from "torph/react";
import { useEffect, useLayoutEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import { audiences, type Person } from "./discovery";
import { ServicePortrait } from "./ServicePortrait";

import "./direction-picker.css";

export function DirectionPicker({
  selected,
  onSelect,
}: {
  selected: Person;
  onSelect: (person: Person) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const organization = "planner" in selected;
  const explicit = new URLSearchParams(location.search).has("audience");
  const [keyboard, setKeyboard] = useState(false);
  function close() {
    if (open) trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const menu = panel.current!;
    const picker = root.current!;
    function position() {
      const rect = picker.getBoundingClientRect();
      const below = innerHeight - rect.bottom - 18;
      const above = rect.top - 18;
      const up = below < menu.scrollHeight + 2 && above > below;
      menu.dataset.side = up ? "top" : "bottom";
      menu.style.maxHeight = Math.max(96, up ? above : below) + "px";
    }
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => setOpen(false), [selected]);
  function reveal(byKey: boolean, last = false) {
    function show() {
      setKeyboard(byKey);
      setOpen(true);
    }
    if (!byKey) return show();
    // Move focus before the next key event can reach the trigger.
    flushSync(show);
    const list = panel.current?.querySelectorAll("button");
    if (list) list[last ? list.length - 1 : 0]?.focus();
  }
  return (
    <div
      className="directionPicker"
      ref={root}
      role="group"
      aria-label="Who are you exploring for?"
      data-keyboard={keyboard}
      onPointerDownCapture={() => setKeyboard(false)}
      onKeyDownCapture={() => setKeyboard(true)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          close();
        }
      }}
    >
      <div className="routePair">
        <button
          {...pressFeedback}
          ref={trigger}
          type="button"
          className="routeChoice"
          aria-current="true"
          aria-expanded={open}
          aria-controls={id}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              reveal(true, e.key === "ArrowUp");
            }
          }}
          onClick={(e) => (open ? close() : reveal(e.detail === 0))}
        >
          <TextMorph duration={250} respectReducedMotion>
            {organization ? "Choose your organization" : "Choose your stage"}
          </TextMorph>
          <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={panel}
        id={id}
        hidden={!open}
        className="routeOptions"
        data-org={organization}
        role="group"
        aria-label={
          organization ? "Choose your organization" : "Choose your stage"
        }
        onKeyDown={(e) => {
          const list = Array.from(e.currentTarget.querySelectorAll("button"));
          const index = list.indexOf(e.target as HTMLButtonElement);
          const keys: Record<string, number> = {
            ArrowUp: index - 1,
            ArrowDown: index + 1,
            Home: 0,
            End: list.length - 1,
          };
          const next = keys[e.key];
          if (typeof next === "number") {
            e.preventDefault();
            list[(next + list.length) % list.length]?.focus();
          }
        }}
      >
        {open &&
          audiences(organization).map((person) => (
            <button
              type="button"
              key={person.id}
              aria-current={
                explicit && person === selected ? "true" : undefined
              }
              onClick={() => {
                close();
                onSelect(person);
              }}
            >
              <ServicePortrait art={person.icon} />
              <span>
                {person.name}
                <small>
                  {person.id === "school"
                    ? "Class 6+ and parents"
                    : person.detail}
                </small>
              </span>
              {explicit && person === selected ? (
                <Check size={18} strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
              )}
            </button>
          ))}
      </div>
    </div>
  );
}

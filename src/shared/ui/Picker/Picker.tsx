"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";

import styles from "./Picker.module.scss";

export interface PickerOption<T extends string> {
  value: T;
  label: string;
  // A picture before the label, such as an avatar or a map
  leading?: ReactNode;
  // A quieter note after the label, such as a player's ELO
  hint?: string;
}

interface PickerProps<T extends string> {
  label: string;
  value: T;
  options: readonly PickerOption<T>[];
  onChange: (value: T) => void;
  // The label above the button; otherwise only screen readers hear it
  showLabel?: boolean;
  className?: string;
}

// How long typed letters add up to one search, in milliseconds
const TYPEAHEAD = 600;
// How far Page Up and Page Down move
const PAGE = 8;
// The room kept between the list and the edges of the window
const MARGIN = 8;

// Whether the list is open in the top layer; older engines know no :popover-open
const inTopLayer = (element: HTMLElement): boolean => {
  try {
    return element.matches(":popover-open");
  } catch {
    return false;
  }
};

// The picture of a choice that names no one thing: an icon on a small tile
export const PickerGlyph = ({ icon }: { icon: IconName }) => (
  <span className={styles.glyph}>
    <Icon name={icon} size={13} />
  </span>
);

// A select-only combobox: a button that opens a styled list of options
const Picker = <T extends string>({
  label,
  value,
  options,
  onChange,
  showLabel = false,
  className,
}: PickerProps<T>) => {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const selected = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );
  const [active, setActive] = useState(selected);
  const chosen = options[selected];
  // The id of an option, which the button points to while it is active
  const optionId = (index: number): string => `${id}-option-${index}`;

  // Opens the list on the chosen option or another one
  const show = (index = selected): void => {
    setActive(index);
    setOpen(true);
  };

  // Takes an option, closes the list and gives the focus back to the button
  const choose = (index: number): void => {
    const option = options[index];
    if (option && option.value !== value) onChange(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  // The option that starts with the letters typed so far; a new letter moves on
  const search = (key: string, current: number): number => {
    const now = Date.now();
    const going = now - typed.current.at < TYPEAHEAD;
    typed.current = { text: going ? typed.current.text + key.toLowerCase() : key.toLowerCase(), at: now };
    const { text } = typed.current;
    const from = going ? current : current + 1;
    const order = [...options.keys()].map((offset) => (from + offset) % options.length);
    return order.find((index) => options[index]?.label.toLowerCase().startsWith(text)) ?? from;
  };

  // Keeps the list under its button, or above it when the window has no room below
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (!open) {
      if (inTopLayer(list)) list.hidePopover();
      return;
    }
    if (typeof list.showPopover === "function" && !inTopLayer(list)) list.showPopover();
    // Moves the list next to the button
    const place = (): void => {
      const button = buttonRef.current;
      if (!button) return;
      const box = button.getBoundingClientRect();
      const height = list.offsetHeight;
      const width = Math.max(list.offsetWidth, box.width);
      const below = window.innerHeight - box.bottom;
      const top = below < height + MARGIN && box.top > below ? box.top - height - 6 : box.bottom + 6;
      list.style.top = `${Math.max(MARGIN, top)}px`;
      list.style.left = `${Math.max(MARGIN, Math.min(box.left, window.innerWidth - width - MARGIN))}px`;
      list.style.minWidth = `${box.width}px`;
    };
    place();
    // A click outside or Escape closes the list in the top layer
    const closed = (event: Event): void => {
      if (event instanceof ToggleEvent && event.newState === "closed") setOpen(false);
    };
    list.addEventListener("toggle", closed);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      list.removeEventListener("toggle", closed);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  // Keeps the active option in view while the keys move through a long list
  useEffect(() => {
    if (open) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  });

  // Keys of the select-only combobox pattern of WAI-ARIA
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const last = options.length - 1;
    const letter = event.key.length === 1 && event.key !== " " && !event.metaKey && !event.ctrlKey;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        show();
      } else if (letter) {
        show(search(event.key, selected));
      }
      return;
    }
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
      PageDown: Math.min(active + PAGE, last),
      PageUp: Math.max(active - PAGE, 0),
    };
    const move = moves[event.key];
    if (move !== undefined) {
      event.preventDefault();
      setActive(move);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab") {
      choose(active);
    } else if (letter) {
      setActive(search(event.key, active));
    }
  };

  return (
    <div className={cx(styles.picker, className)}>
      <span id={`${id}-label`} className={showLabel ? styles.label : "visually-hidden"}>
        {label}
      </span>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? optionId(active) : undefined}
        onPointerDown={() => {
          wasOpen.current = open;
        }}
        onClick={() => {
          if (wasOpen.current) {
            wasOpen.current = false;
            setOpen(false);
          } else {
            show();
          }
        }}
        onKeyDown={onKeyDown}
        className={cx(styles.trigger, open && styles.open)}
      >
        {chosen?.leading ? (
          <span aria-hidden="true" className={styles.leading}>
            {chosen.leading}
          </span>
        ) : null}
        <span id={`${id}-value`} className={styles.value}>
          {chosen?.label}
        </span>
        {chosen?.hint ? <span className={styles.hint}>{chosen.hint}</span> : null}
        <Icon name="chevronDown" size={16} className={styles.chevron} />
      </button>
      <div ref={listRef} popover="auto" hidden={!open} className={styles.popover}>
        <div id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={styles.list}>
          {options.map((option, index) => (
            <div
              key={option.value}
              id={optionId(index)}
              role="option"
              aria-selected={index === selected}
              tabIndex={-1}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  choose(index);
                }
              }}
              className={cx(styles.option, index === active && styles.active, index === selected && styles.selected)}
            >
              {option.leading ? (
                <span aria-hidden="true" className={styles.leading}>
                  {option.leading}
                </span>
              ) : null}
              <span className={styles.optionLabel}>{option.label}</span>
              {option.hint ? <span className={styles.hint}>{option.hint}</span> : null}
              <Icon name="check" size={15} className={styles.check} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Picker;

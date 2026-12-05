"use client";

import { useId, useRef, useState, type KeyboardEvent, type ToggleEvent } from "react";

import {
  DAY_RANGES,
  MATCH_RANGES,
  MAX_MATCHES,
  isPreset,
  maxCount,
  rangeOf,
  rangeSpec,
  type Range,
  type RangeSpec,
  type RangeUnit,
} from "@/features/squad/model/range";
import { setRange } from "@/features/squad/model/useRange";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import Icon from "@/shared/ui/Icon/Icon";
import SegmentedControl from "@/shared/ui/SegmentedControl/SegmentedControl";

import styles from "./RangePicker.module.scss";

// How long a typed or stepped count waits to settle before it applies, in ms
const SETTLE = 250;

// Only digits fit the field
const DIGITS = /^\d{0,3}$/u;

interface RangePickerProps {
  range: Range;
}

// A button naming the range, opening two short lists and a count of one's own
const RangePicker = ({ range }: RangePickerProps) => {
  const { t, format } = useI18n();
  const id = `range-${useId().replaceAll(":", "")}`;
  const current = rangeSpec(range);
  const own = !isPreset(range);
  const [unit, setUnit] = useState<RangeUnit>(current.unit);
  const [text, setText] = useState(String(current.count));
  const timer = useRef<number | undefined>(undefined);
  const pending = useRef<Range | null>(null);
  const max = maxCount(unit);
  const typed = Number.parseInt(text, 10);
  // An empty field keeps the range there is, in this unit
  const count = typed >= 1 ? Math.min(typed, max) : unit === current.unit ? current.count : 1;
  // A range in words, such as the last 14 days, a day as the last 24 hours
  const caption = (spec: RangeSpec) =>
    spec.unit === "days" && spec.count === 1
      ? t("range.lastDay")
      : t(spec.unit === "days" ? "range.option.days" : "range.option.matches", { count: spec.count });
  // A listed range under its list's heading, such as 20 matches or 24 hours
  const short = (spec: RangeSpec) =>
    spec.unit === "days" && spec.count === 1
      ? t("range.hours24")
      : `${format.integer(spec.count)} ${t(spec.unit === "days" ? "range.unit.days" : "range.unit.matches", { count: spec.count })}`;

  // Closes the panel, as a pick from a list does
  const close = () => {
    const panel = document.getElementById(id);
    if (panel && typeof panel.hidePopover === "function") panel.hidePopover();
  };

  // Puts a waiting range into the address now
  const flush = () => {
    window.clearTimeout(timer.current);
    if (pending.current) setRange(pending.current);
    pending.current = null;
  };

  // Puts a range into the address, at once or once the input settles
  const commit = (next: Range, wait: boolean) => {
    pending.current = next;
    window.clearTimeout(timer.current);
    if (wait) timer.current = window.setTimeout(flush, SETTLE);
    else flush();
  };

  // Takes a listed range and closes the panel
  const pick = (value: Range) => {
    commit(value, false);
    close();
  };

  // Takes a count from the steps, keeping the panel open
  const step = (next: number) => {
    const value = rangeOf(unit, next);
    setText(String(rangeSpec(value).count));
    commit(value, true);
  };

  // Counts days or matches instead, keeping the count where it fits
  const switchUnit = (next: RangeUnit) => {
    const value = rangeOf(next, count);
    setUnit(next);
    setText(String(rangeSpec(value).count));
    commit(value, false);
  };

  // Typing keeps what is there, held to the largest, and moves the range
  const type = (value: string) => {
    if (!DIGITS.test(value)) return;
    const next = Number.parseInt(value, 10);
    setText(next > max ? String(max) : value);
    if (next >= 1) commit(rangeOf(unit, next), true);
  };

  // Enter takes the count and closes the panel
  const enter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    commit(rangeOf(unit, count), false);
    close();
  };

  // The panel starts from the range on show and sends what waits on close
  const toggle = (event: ToggleEvent<HTMLDialogElement>) => {
    if (event.newState === "open") {
      setUnit(current.unit);
      setText(String(current.count));
    } else {
      flush();
    }
  };

  // A listed range as a button that carries a tick when it is the range
  const preset = (value: Range) => {
    const chosen = range === value;
    return (
      <button key={value} type="button" aria-pressed={chosen} className={styles.preset} onClick={() => pick(value)}>
        {short(rangeSpec(value))}
        {chosen ? <Icon name="check" size={16} className={styles.tick} /> : null}
      </button>
    );
  };

  return (
    <div className={styles.picker}>
      <button type="button" popoverTarget={id} aria-haspopup="dialog" className={styles.button}>
        <Icon name="span" size={16} className={styles.icon} />
        <span className="visually-hidden">{`${t("range.custom.title")}: `}</span>
        <span className={styles.label}>
          <span className={styles.long}>{caption(current)}</span>
          <span className={styles.short}>{short(current)}</span>
        </span>
        <Icon name="chevronDown" size={16} className={styles.chevron} />
      </button>
      <dialog id={id} popover="auto" aria-labelledby={`${id}-title`} className={styles.panel} onToggle={toggle}>
        <p id={`${id}-title`} className={styles.title}>
          {t("range.custom.title")}
        </p>
        <div className={styles.lists}>
          <fieldset className={styles.list}>
            <legend className={styles.legend}>{t("range.byMatches")}</legend>
            {MATCH_RANGES.map(preset)}
          </fieldset>
          <fieldset className={styles.list}>
            <legend className={styles.legend}>{t("range.byDays")}</legend>
            {DAY_RANGES.map(preset)}
          </fieldset>
        </div>
        <div className={styles.own}>
          <p className={styles.ownLabel}>{t("range.own")}</p>
          <div className={styles.count}>
            <button
              type="button"
              className={styles.step}
              aria-label={t("range.custom.fewer")}
              title={t("range.custom.fewer")}
              disabled={count <= 1}
              onClick={() => step(count - 1)}
            >
              <Icon name="minus" size={16} />
            </button>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              enterKeyHint="done"
              maxLength={3}
              value={text}
              aria-label={t("range.custom.count")}
              aria-describedby={`${id}-said`}
              className={cx(styles.field, own && styles.fieldOwn)}
              onChange={(event) => type(event.target.value)}
              onBlur={() => setText(String(count))}
              onKeyDown={enter}
            />
            <button
              type="button"
              className={styles.step}
              aria-label={t("range.custom.more")}
              title={t("range.custom.more")}
              disabled={count >= max}
              onClick={() => step(count + 1)}
            >
              <Icon name="plus" size={16} />
            </button>
          </div>
          <SegmentedControl
            hideLabel
            size="sm"
            label={t("range.custom.unit")}
            value={unit}
            onChange={switchUnit}
            className={styles.unit}
            options={[
              { value: "matches", label: t("range.custom.matches") },
              { value: "days", label: t("range.custom.days") },
            ]}
          />
        </div>
        <p id={`${id}-said`} className={styles.note}>
          {caption({ unit, count })}
          {unit === "days" ? ` · ${t("range.custom.note.days", { count: MAX_MATCHES })}` : null}
        </p>
      </dialog>
    </div>
  );
};

export default RangePicker;

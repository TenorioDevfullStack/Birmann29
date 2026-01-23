"use client";

import { useRef } from "react";
import type { ChecklistField, ChecklistItem } from "@/types/building";
import { useAppStore } from "@/store/useAppStore";

type ChecklistFormProps = {
  sectorId: string;
  items: ChecklistItem[];
};

const fieldStyles =
  "w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none";

function FieldInput({
  field,
  value,
  onChange,
  name
}: {
  field: ChecklistField;
  value: string | number | undefined;
  onChange: (nextValue: string | number) => void;
  name: string;
}) {
  if (field.type === "select") {
    return (
      <select
        aria-label={field.label}
        className={fieldStyles}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Selecione</option>
        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "number") {
    return (
      <div className="flex items-center gap-2">
        <input
          aria-label={field.label}
          className={fieldStyles}
          type="number"
          step="0.1"
          placeholder={field.placeholder ?? "0.0"}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
        />
        {field.unit ? (
          <span className="text-xs uppercase tracking-[0.2em] text-muted">
            {field.unit}
          </span>
        ) : null}
      </div>
    );
  }

  if (field.type === "text") {
    return (
      <input
        aria-label={field.label}
        className={fieldStyles}
        type="text"
        placeholder={field.placeholder ?? ""}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {field.options?.map((option) => {
        const selected = value === option;
        return (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
              selected
                ? "border-accent text-accent"
                : "border-white/10 text-muted hover:border-white/30 hover:text-white"
            }`}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              checked={selected}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        );
      })}
    </div>
  );
}

export default function ChecklistForm({ sectorId, items }: ChecklistFormProps) {
  const formRef = useRef<HTMLDivElement>(null);
  const pendingScrollTop = useRef<number | null>(null);
  const responses = useAppStore(
    (state) => state.checklistBySector[sectorId] ?? {}
  );
  const setChecklistValue = useAppStore((state) => state.setChecklistValue);
  const setChecklistNotes = useAppStore((state) => state.setChecklistNotes);

  const captureScrollTop = () => {
    const container = formRef.current?.closest(
      "[data-scroll-container]"
    ) as HTMLElement | null;
    if (!container) {
      pendingScrollTop.current = null;
      return;
    }
    pendingScrollTop.current = container.scrollTop;
  };

  const withScrollLock = (action: () => void) => {
    const container = formRef.current?.closest(
      "[data-scroll-container]"
    ) as HTMLElement | null;
    if (!container) {
      action();
      return;
    }
    const scrollTop = pendingScrollTop.current ?? container.scrollTop;
    pendingScrollTop.current = null;
    action();
    requestAnimationFrame(() => {
      container.scrollTop = scrollTop;
    });
  };

  return (
    <div
      ref={formRef}
      className="flex flex-col gap-4"
      onPointerDownCapture={captureScrollTop}
    >
      {items.map((item) => {
        const current = responses[item.id] ?? { fields: {}, notes: "" };
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-white">{item.label}</p>
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                {Object.keys(current.fields ?? {}).length
                  ? "Preenchido"
                  : "Sem preenchimento"}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              {item.fields.map((field) => (
                <div key={field.id}>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    {field.label}
                  </p>
                  <div className="mt-2">
                    <FieldInput
                      field={field}
                      value={current.fields?.[field.id]}
                      name={`${sectorId}-${item.id}-${field.id}`}
                      onChange={(value) =>
                        withScrollLock(() =>
                          setChecklistValue(sectorId, item.id, field.id, value)
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
            <textarea
              className="mt-4 w-full rounded-xl border border-white/10 bg-black/40 p-3 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none"
              rows={2}
              placeholder={item.notesLabel ?? "Observações"}
              value={current.notes ?? ""}
              onChange={(event) =>
                setChecklistNotes(sectorId, item.id, event.target.value)
              }
            />
          </div>
        );
      })}
      <p className="text-xs text-muted">
        Checklist salvo localmente no navegador.
      </p>
    </div>
  );
}

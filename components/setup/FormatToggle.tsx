"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";
import { useSettings } from "@/lib/hooks/useSessionState";
import { useSetFormat } from "@/lib/hooks/useSettingsMutations";
import { anyMatchStarted, hasSessionStarted } from "@/lib/mutations/settings";
import { useSessionState } from "@/lib/hooks/useSessionState";

const FORMATS = [
  { value: "singles", label: "Singles" },
  { value: "doubles", label: "Doubles" },
] as const;

export function FormatToggle() {
  const settings = useSettings();
  const { state } = useSessionState();
  const locked = hasSessionStarted(state);
  const setFormat = useSetFormat();

  return (
    <div className="px-3 py-2">
      <div className="mb-1.5 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Format</h2>
        {locked && (
          <span className="text-xs text-muted-foreground">
            {anyMatchStarted(state) ? "Locked once the session starts" : "Locked — use Stop session on Round to edit"}
          </span>
        )}
      </div>
      <SegmentedControl
        options={FORMATS}
        value={settings.format}
        disabled={locked}
        onChange={(format) => setFormat.mutate({ format })}
      />
    </div>
  );
}

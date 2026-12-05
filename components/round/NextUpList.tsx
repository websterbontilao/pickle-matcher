import { Armchair, Lock, Sparkles, Zap } from "lucide-react";
import { Popover } from "@base-ui/react/popover";
import { Button } from "@/components/ui/button";
import { REST_REASON } from "@/lib/engine/restRules";
import { nextUpOrder } from "@/lib/mutations/forecast";
import type { SessionState } from "@/lib/schemas";

const GUARANTEED_REASON = "Guaranteed to play next — sat out too many times in a row";
const NEWCOMER_REASON = "New player — first in line for their first match";
const PLANNED_REASON = "Locked into a planned match on the Upcoming tab";

// A popover, not a tooltip: tooltips never open on touch, and this is
// mostly used on phones. Still opens on hover for mouse users.
function StatusIcon({ icon: Icon, label, className }: { icon: typeof Armchair; label: string; className: string }) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={0}
        aria-label={label}
        render={<Button variant="ghost" size="icon-xs" className="-my-1 self-center pointer-coarse:-my-3" />}
      >
        <Icon className={className} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top" sideOffset={4} className="isolate z-50">
          <Popover.Popup className="max-w-xs rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md">
            {label}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Preview of who's waiting and in what priority order the scheduling
 * engine will actually use for the next court that frees up — players
 * locked into planned matches first, then the engine's own ranked queue
 * (newcomers, then guaranteed, then normal priority, then resting), so it
 * can't drift from what actually happens or from the Upcoming tab.
 * Excludes anyone currently playing, so it only shows who's actually next.
 * Always renders (rather than disappearing) once there's an active roster,
 * so "everyone's currently playing" reads as expected, not as a missing
 * panel. */
export function NextUpList({ state }: { state: SessionState }) {
  const units = nextUpOrder(state);
  const playersById = new Map(state.players.map((p) => [p.id, p]));

  if (!state.players.some((p) => p.active)) return null;

  return (
    <div className="md:sticky md:top-12">
      <h2 className="border-b px-3 py-2 text-sm font-semibold">Next up</h2>
      {units.length === 0 ? (
        <p className="px-3 py-2 text-sm text-muted-foreground">Everyone is currently playing</p>
      ) : (
        <ol className="divide-y">
          {units.map((unit, i) => {
            const unitPlayers = unit.playerIds.map((id) => playersById.get(id));
            return (
              <li
                key={unit.playerIds.join("+")}
                className="flex items-center justify-between gap-2 px-3 py-1.5 text-sm"
              >
                <span className="flex min-w-0 items-baseline gap-1.5">
                  <span className="w-4 shrink-0 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
                  <span>{unitPlayers.map((p) => p?.name ?? "Unknown").join(" & ")}</span>
                  {unit.plannedIndex !== null && (
                    <StatusIcon icon={Lock} label={PLANNED_REASON} className="size-3 shrink-0 text-primary" />
                  )}
                  {unit.plannedIndex === null && unit.tier === "newcomer" && (
                    <StatusIcon icon={Sparkles} label={NEWCOMER_REASON} className="size-3 shrink-0 text-primary" />
                  )}
                  {unit.plannedIndex === null && unit.tier === "resting" && (
                    <StatusIcon
                      icon={Armchair}
                      label={REST_REASON}
                      className="size-3 shrink-0 text-amber-600 dark:text-amber-400"
                    />
                  )}
                  {unit.plannedIndex === null && unit.tier === "guaranteed" && (
                    <StatusIcon icon={Zap} label={GUARANTEED_REASON} className="size-3 shrink-0 text-primary" />
                  )}
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {unitPlayers.map((p) => p?.gamesPlayed ?? 0).join("/")} Games
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

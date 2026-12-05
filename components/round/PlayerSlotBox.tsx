"use client";

import { ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Player } from "@/lib/schemas";

const byName = (a: Player, b: Player) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" });

export function PlayerSlotBox({
  player,
  swappable,
  candidates,
  onSwap,
}: {
  player: Player;
  swappable: boolean;
  candidates: Player[];
  onSwap: (inPlayerId: string) => void;
}) {
  return (
    <div
      className="flex min-w-0 max-w-full items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-sm pointer-coarse:py-0 pointer-coarse:pr-0"
      title={player.name}
    >
      <span className="min-w-0 truncate">{player.name}</span>
      {swappable && (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon" className="size-6 shrink-0" aria-label={`Swap ${player.name}`} />}
          >
            <ArrowLeftRight className="size-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {candidates.length === 0 ? (
              <div className="px-2 py-1.5 text-xs text-muted-foreground">No one else available to swap</div>
            ) : (
              [...candidates].sort(byName).map((c) => (
                <DropdownMenuItem key={c.id} onClick={() => onSwap(c.id)}>
                  Swap in {c.name}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

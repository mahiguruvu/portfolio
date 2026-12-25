"use client";

import { CommandPalette } from "./command-palette";
import { ChatPanel } from "./chat-panel";

export function OverlayRoot() {
  return (
    <>
      <CommandPalette />
      <ChatPanel />
    </>
  );
}

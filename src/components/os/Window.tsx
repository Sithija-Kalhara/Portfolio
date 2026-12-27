"use client";

import { useEffect, type ReactNode, type RefObject } from "react";
import { motion, useDragControls, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  z: number;
  focused: boolean;
  maximized: boolean;
  frame: { x: number; y: number; w: number; h: number };
  bounds: RefObject<HTMLDivElement>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  onMoved: (x: number, y: number) => void;
  children: ReactNode;
  /** terminal-style windows use a darker body */
  dark?: boolean;
};

export function Window({
  title, z, focused, maximized, frame, bounds, onFocus, onClose, onMinimize,
  onToggleMax, onMoved, children, dark,
}: Props) {
  const controls = useDragControls();
  const x = useMotionValue(frame.x);
  const y = useMotionValue(frame.y);

  // keep motion values in sync when the frame is reset (e.g. un-maximize)
  useEffect(() => { x.set(frame.x); y.set(frame.y); }, [frame.x, frame.y, x, y]);

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      onPointerDown={onFocus}
      drag={!maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={bounds}
      onDragEnd={() => onMoved(x.get(), y.get())}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.16 } }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      style={
        maximized
          ? { position: "absolute", left: 8, top: 8, right: 8, bottom: 8, zIndex: z, x: 0, y: 0 }
          : { position: "absolute", left: 0, top: 0, width: frame.w, height: frame.h, zIndex: z, x, y }
      }
      className={cn(
        "flex flex-col overflow-hidden rounded-[14px] border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl",
        dark ? "bg-[#05050a]/95" : "bg-panel/90",
        focused ? "border-white/[0.14]" : "border-white/[0.07] opacity-[0.97]"
      )}
    >
      {/* title bar — the only drag handle */}
      <header
        onPointerDown={(e) => { if (!maximized) controls.start(e); }}
        onDoubleClick={onToggleMax}
        className={cn(
          "relative flex h-9 shrink-0 select-none items-center border-b border-white/[0.06] px-3.5",
          maximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        )}
      >
        <div className="group flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
          <TrafficLight color="#ff5f57" label="Close" glyph="×" onClick={onClose} />
          <TrafficLight color="#febc2e" label="Minimize" glyph="–" onClick={onMinimize} />
          <TrafficLight color="#28c840" label={maximized ? "Restore" : "Maximize"} glyph="+" onClick={onToggleMax} />
        </div>
        <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-[11.5px] text-ink-faint">
          {title}
        </span>
      </header>

      <div className="os-app relative min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
    </motion.section>
  );
}

function TrafficLight({ color, label, glyph, onClick }: { color: string; label: string; glyph: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-3 w-3 items-center justify-center rounded-full text-[9px] font-bold leading-none text-black/0 transition-colors group-hover:text-black/60"
      style={{ backgroundColor: color }}
    >
      {glyph}
    </button>
  );
}

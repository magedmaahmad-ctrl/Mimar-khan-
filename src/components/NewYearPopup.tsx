import { useEffect, useState, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "./NewYearPopup.css";

const startsAt = new Date(2027, 0, 1).getTime();
const endsAt = new Date(2027, 0, 2).getTime();

const bursts = [
  { x: 22, y: 23, delay: 0, color: "#ffce85" },
  { x: 78, y: 22, delay: 260, color: "#ff8b7c" },
  { x: 84, y: 73, delay: 680, color: "#ffcf98" },
  { x: 17, y: 72, delay: 930, color: "#ff8b7c" },
  { x: 50, y: 12, delay: 1330, color: "#fff0cd" },
];

const sparks = Array.from({ length: 20 }, (_, index) => ({
  "--angle": `${index * 18}deg`,
  "--distance": `${45 + (index * 13) % 36}px`,
  "--flight": `${880 + (index * 41) % 280}ms`,
}) as CSSProperties);

export default function NewYearPopup() {
  const [open, setOpen] = useState(() => {
    const now = Date.now();
    return now >= startsAt && now < endsAt;
  });

  useEffect(() => {
    if (!open) return;
    const expiry = window.setTimeout(() => setOpen(false), Math.max(0, endsAt - Date.now()));
    return () => window.clearTimeout(expiry);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/75" />
        <Dialog.Content
          aria-describedby={undefined}
          className="new-year-popup fixed left-1/2 top-1/2 z-[111] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-[#ac7c51] px-5 py-12 text-center text-[#fff4e5] shadow-2xl sm:px-10 sm:py-16"
        >
          <div aria-hidden="true" className="new-year-fireworks pointer-events-none absolute inset-0">
            {bursts.map(({ x, y, delay, color }) => (
              <div key={delay} className="absolute" style={{ left: `${x}%`, top: `${y}%`, color }}>
                {sparks.map((style, index) => (
                  <span key={index} className="new-year-spark" style={{ ...style, animationDelay: `${delay}ms` }} />
                ))}
              </div>
            ))}
          </div>
          <div className="relative">
            <Dialog.Title className="font-serif text-4xl leading-tight sm:text-6xl">
              Happy New Year!
            </Dialog.Title>
            <Dialog.Close className="mt-7 min-h-11 border border-[#e7b786] bg-[#1c1414] px-6 text-sm font-medium transition-colors hover:bg-[#4a302a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7b786]">
              Continue to website
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

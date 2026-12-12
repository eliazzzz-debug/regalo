import type { ReactNode } from "react";
import type { JournalArtKind } from "../../data/journal";
import { Character } from "../art/Characters";
import { Sticker } from "../art/Stickers";
import { Butterfly, CloudShape, FlowerShape, HeartShape, SparkleShape, StarShape } from "../art/Shapes";
import { cn } from "../../utils/cn";

function Frame({ className, children }: { className: string; children: ReactNode }) {
  return <div className={cn("relative aspect-[10/7] w-full overflow-hidden", className)}>{children}</div>;
}

/** Pequeñas ilustraciones para cada página del diario. */
export function JournalArt({ kind }: { kind: JournalArtKind }) {
  switch (kind) {
    case "picnic":
      return (
        <Frame className="bg-gradient-to-b from-cielo-200 to-[#cdeed8]">
          <CloudShape className="absolute left-[6%] top-[8%] w-[28%] opacity-90" />
          <CloudShape className="absolute right-[8%] top-[16%] w-[20%] opacity-80" />
          <div className="absolute inset-x-[8%] bottom-[6%] h-[34%] -skew-x-12 rounded-md bg-[conic-gradient(#ffc2dc_25%,#fff_0_50%,#ffc2dc_0_75%,#fff_0)] [background-size:22px_22px] shadow-md" />
          <Character kind="chiikawa" mood="cheer" className="absolute bottom-[14%] left-[10%] w-[32%]" />
          <Character kind="usagi" mood="happy" className="absolute bottom-[14%] right-[10%] w-[32%]" />
          <Sticker kind="strawberry" className="absolute bottom-[12%] left-[42%] w-[16%]" />
        </Frame>
      );
    case "stars":
      return (
        <Frame className="bg-gradient-to-b from-[#3b2d78] via-[#6a52b8] to-[#b79cf0]">
          <StarShape className="anim-twinkle absolute left-[12%] top-[14%] w-[9%]" />
          <StarShape className="anim-twinkle absolute right-[16%] top-[30%] w-[7%]" color="#fff1b8" style={{ ["--delay" as string]: "1s" }} />
          <SparkleShape className="anim-twinkle absolute left-[30%] top-[10%] w-[5%]" />
          <SparkleShape className="anim-twinkle absolute right-[34%] top-[12%] w-[6%]" style={{ ["--delay" as string]: "2s" }} />
          <Sticker kind="moon" className="absolute right-[8%] top-[6%] w-[20%]" />
          <div className="absolute inset-x-0 bottom-0 h-[24%] rounded-t-[50%] bg-[#8f78d8]" />
          <Character kind="hachiware" mood="surprised" className="absolute bottom-[4%] left-1/2 w-[38%] -translate-x-1/2" />
        </Frame>
      );
    case "rain":
      return (
        <Frame className="bg-gradient-to-b from-[#b9cbe6] to-[#d9e3f3]">
          {Array.from({ length: 14 }, (_, i) => (
            <span
              key={i}
              className="absolute w-[2px] rotate-12 rounded-full bg-white/70"
              style={{ left: `${(i * 7.3) % 96}%`, top: `${(i * 23) % 60}%`, height: "12%" }}
            />
          ))}
          <div className="absolute bottom-0 inset-x-0 h-[16%] bg-[#9fb7da]/60" />
          <div className="absolute left-1/2 top-[8%] h-[30%] w-[48%] -translate-x-1/2 rounded-t-full bg-blush-300 shadow-md [clip-path:polygon(0_100%,0_40%,50%_0,100%_40%,100%_100%,85%_80%,65%_100%,50%_80%,35%_100%,15%_80%)]" />
          <div className="absolute left-1/2 top-[30%] h-[22%] w-[3px] -translate-x-1/2 bg-lav-400" />
          <Character kind="chiikawa" mood="happy" className="absolute bottom-[2%] left-1/2 w-[40%] -translate-x-1/2" />
        </Frame>
      );
    case "cake":
      return (
        <Frame className="bg-gradient-to-b from-butter-200 to-blush-100">
          <div className="absolute inset-x-0 top-[4%] flex justify-around">
            {["#ff8fb8", "#9fd1fb", "#ffe48a", "#c6adf6", "#b8e6c8", "#ff8fb8"].map((c, i) => (
              <span key={i} className="h-5 w-4 [clip-path:polygon(0_0,100%_0,50%_100%)]" style={{ background: c }} />
            ))}
          </div>
          <Sticker kind="cake" className="absolute left-1/2 top-[14%] w-[44%] -translate-x-1/2" />
          <Character kind="usagi" mood="cheer" className="absolute bottom-[4%] left-[6%] w-[30%]" />
          <Character kind="chiikawa" mood="love" className="absolute bottom-[4%] right-[6%] w-[30%]" />
          <SparkleShape className="anim-twinkle absolute left-[34%] top-[16%] w-[6%]" color="#ffd25e" />
        </Frame>
      );
    case "flowers":
      return (
        <Frame className="bg-gradient-to-b from-blush-100 to-[#cdeed8]">
          <Butterfly className="absolute right-[14%] top-[14%] w-[12%]" />
          <div className="absolute inset-x-[4%] bottom-0 flex items-end justify-between">
            {[1, 2, 3, 4, 1, 2].map((k, i) => (
              <FlowerShape key={i} kind={k} className={i % 2 ? "w-[13%]" : "w-[16%]"} />
            ))}
          </div>
          <Character kind="usagi" mood="happy" flower className="absolute bottom-[6%] left-1/2 w-[38%] -translate-x-1/2" />
        </Frame>
      );
    case "sleep":
      return (
        <Frame className="bg-gradient-to-b from-[#4a3a8c] to-[#8f78d8]">
          <StarShape className="anim-twinkle absolute left-[10%] top-[12%] w-[7%]" />
          <StarShape className="anim-twinkle absolute right-[14%] top-[40%] w-[6%]" color="#fff1b8" style={{ ["--delay" as string]: "1.2s" }} />
          <Sticker kind="moon" className="absolute right-[10%] top-[6%] w-[18%]" />
          <span className="absolute left-[58%] top-[20%] font-hand text-3xl text-white/90">z z z</span>
          <div className="absolute inset-x-[10%] bottom-[8%] h-[34%] rounded-[2rem] bg-blush-200 shadow-md" />
          <Character kind="chiikawa" mood="sleepy" className="absolute bottom-[14%] left-[28%] w-[34%]" />
          <HeartShape className="absolute bottom-[10%] right-[18%] w-[8%] opacity-80" />
        </Frame>
      );
  }
}

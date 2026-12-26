import type { ReactElement } from "react";
import { useEffect, useState } from "react"
// types;
import { Anneal } from "@/vendor/crucible/anneal/anneal";
import { Cipher } from "@/vendor/crucible/cipher/cipher";
import { Gild } from "@/vendor/crucible/gild/gild";
import { Murmur, useScriptedStream } from "@/vendor/crucible/murmur/murmur";
import { Relay } from "@/vendor/crucible/relay/relay";
import { Sluice } from "@/vendor/crucible/sluice/sluice";
import { Quota } from "@/vendor/crucible/quota/quota";
import { Quench } from "@/vendor/crucible/quench/quench";
import { Sheen } from "@/vendor/crucible/sheen/sheen";
import { Piston } from "@/vendor/crucible/piston/piston";
import { Flywheel } from "@/vendor/crucible/flywheel/flywheel";
import type { RelayStatus } from "@/vendor/crucible/relay/relay";
import { Stage } from "./stage";
import { useLang } from "@/lib/i18n";

function T({ zh, en }: { zh: string; en: string }) {
  const [lang] = useLang();
  return <>{lang === "en" ? en : zh}</>;
}

function MurmurDemo() {
  const [lang] = useLang();
  const stream = useScriptedStream(
    lang === "en"
      ? "Each arriving word fades smoothly upward into place — crafted for streaming AI responses."
      : "每个到达的词会向上淡入就位。适合用在 AI 对话的流式回答里，思考过程也可以折叠显示。",
    { cps: 36, startDelay: 400 },
  );
  return (
    <Stage>
      <div className="w-[min(420px,90%)] text-left text-[#f2eee6]">
        <Murmur text={stream.text} streaming={stream.streaming} thinking={false} />
      </div>
    </Stage>
  );
}

function RelayDemo() {
  const [lang] = useLang();
  const sequence: RelayStatus[] = ["pending", "running", "success"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % sequence.length), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <Stage>
      <div className="w-full max-w-[400px]">
        <Relay
          className="relay-demo"
          lang={lang}
          name={lang === "zh" ? "搜索文档" : "search_docs"}
          summary={lang === "en" ? "Checking license terms" : "查找许可条款"}
          status={sequence[i]}
        />
      </div>
    </Stage>
  );
}

function SluiceDemo() {
  const [lang] = useLang();
  const [v, setV] = useState("");
  return (
    <Stage>
      <div className="w-[min(440px,94%)] pointer-events-auto">
        <Sluice
          lang={lang}
          label={lang === "zh" ? "消息" : "Message"}
          value={v}
          onValueChange={setV}
          placeholder={lang === "en" ? "Ask anything…" : "问任何事…"}
          onSubmit={() => setV("")}
        />
      </div>
    </Stage>
  );
}

function AnnealDemo() {
  const [lang] = useLang();
  return (
    <Stage>
      <Anneal by="word" repeat className="text-3xl font-medium tracking-tight text-[#f2eee6]">
        {lang === "en" ? "Text sharpens cleanly from blur" : "文字从模糊里退火变清晰"}
      </Anneal>
    </Stage>
  );
}

function CipherDemo() {
  const [lang] = useLang();
  return (
    <Stage>
      <Cipher className="text-3xl font-medium tracking-tight text-[#f2eee6]" repeat>
        {lang === "en" ? "Glyphs decode into clear text" : "符文翻搅后再淬成句子"}
      </Cipher>
    </Stage>
  );
}

function GildDemo() {
  const [lang] = useLang();
  return (
    <Stage>
      <Gild className="text-4xl font-medium tracking-tight">
        {lang === "en" ? "Gilded light across type" : "鎏金扫过字形"}
      </Gild>
    </Stage>
  );
}

const zhCount = new Intl.NumberFormat("zh-CN", { notation: "compact", maximumFractionDigits: 1 });

function QuotaDemo() {
  const [lang] = useLang();
  const zh = lang === "zh";
  return (
    <Stage>
      <div className="w-full max-w-sm">
        <Quota
          lang={lang}
          label={zh ? "上下文窗口" : "Context window"}
          unit={zh ? "词元" : "tokens"}
          format={zh ? zhCount.format : "compact"}
          freeLabel={zh ? "剩余" : "Free"}
          note={zh ? "即将压缩上下文" : "Compacting soon"}
          limit={200000}
          segments={[
            { label: zh ? "系统" : "System", value: 12000, color: "#8b7cff" },
            { label: zh ? "工具" : "Tools", value: 28000, color: "#e07a3d" },
            { label: zh ? "消息" : "Messages", value: 64000, color: "#f0c37a" },
          ]}
        />
      </div>
    </Stage>
  );
}

export const cruciblePreviews: Record<string, () => ReactElement> = {
  "crucible-anneal": () => <AnnealDemo />,
  "crucible-cipher": () => <CipherDemo />,
  "crucible-gild": () => <GildDemo />,
  "crucible-murmur": () => <MurmurDemo />,
  "crucible-relay": () => <RelayDemo />,
  "crucible-sluice": () => <SluiceDemo />,
  "crucible-quota": QuotaDemo,
  "crucible-quench": () => (
    <Stage>
      <div className="pointer-events-auto">
        <Quench className="px-6 py-3 text-sm">
          <T zh="点击看涟漪" en="Click for ripple" />
        </Quench>
      </div>
    </Stage>
  ),
  "crucible-sheen": () => (
    <Stage>
      <Sheen>
        <T zh="扫光按钮" en="Sheen Button" />
      </Sheen>
    </Stage>
  ),
  "crucible-piston": function PistonDemo() {
    const [lang] = useLang();
    return (
      <Stage>
        <div className="pointer-events-auto">
          <Piston lang={lang} onClick={() => new Promise((r) => setTimeout(r, 900))} className="px-6 py-3 text-sm">
            {lang === "zh" ? "提交" : "Submit"}
          </Piston>
        </div>
      </Stage>
    );
  },
  "crucible-flywheel": function FlywheelDemo() {
    const [lang] = useLang();
    const label = lang === "zh" ? "加载中" : "Loading";
    return (
      <Stage>
        <div className="flex items-center gap-8">
          <Flywheel label={label} variant="ring" size={56} />
          <Flywheel label={label} variant="dots-orbit" size={56} />
          <Flywheel label={label} variant="dual-ring" size={56} />
        </div>
      </Stage>
    );
  },
};

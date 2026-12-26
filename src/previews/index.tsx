import { useT } from "@/lib/i18n";
import { useEffect, useState, type ReactElement } from "react";

type PreviewFn = () => ReactElement;
type PreviewMapRecord = Record<string, PreviewFn>;

const groups: Record<string, () => Promise<PreviewMapRecord>> = {
  mekai: () => import("./mekai").then((mod) => mod.mekaiPreviews),
  voiceorbs: () => import("./voiceorbs").then((mod) => mod.voiceorbsPreviews),
  libraries: () => import("./libraries").then((mod) => mod.librariesPreviews),
  crucible: () => import("./crucible").then((mod) => mod.cruciblePreviews),
  thinkingorbs: () => import("./thinkingorbs").then((mod) => mod.thinkingorbsPreviews),
  dots: () => import("./dots").then((mod) => mod.dotsPreviews),
};

function groupOf(id: string) {
  const key = id.split("-")[0];
  return key in groups ? key : "";
}

export function PreviewMap({ id, onFailure }: { id: string; onFailure: () => void }) {
  const { t } = useT();
  const [Comp, setComp] = useState<PreviewFn | null>(null);

  useEffect(() => {
    let cancel = false;
    const group = groupOf(id);
    setComp(null);
    if (!group) {
      onFailure();
      return;
    }
    groups[group]().then((map) => {
      if (cancel) return;
      const next = map[id];
      if (!next) onFailure();
      else setComp(() => next);
    }).catch(() => { if (!cancel) onFailure(); });
    return () => {
      cancel = true;
    };
  }, [id, onFailure]);
  if (!Comp) {
    return <div className="h-full grid place-items-center text-xs text-[#8f877c]">{t.loadingPreview}</div>;
  }
  return <Comp />;
}

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { loadItemSource } from "@/data/load-source";
import type { Item, ItemSource } from "./types";

/** While switching demos, never expose a previous demo's files or copy actions. */
export function useItemSource(item?: Item) {
  const id = item?.id;
  const [request, setRequest] = useState<{ id: string; value: ItemSource }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    loadItemSource(id).then((value) => {
      if (!cancelled) setRequest({ id, value });
    });
    return () => { cancelled = true; };
  }, [id, attempt]);
  const source = request && request.id === id ? request.value : null;
  const [lang] = useLang();
  const [originalId, setOriginalId] = useState<string>();
  const example = source?.examples?.[lang];
  const original = originalId === id + lang;
  const files = useMemo(() => example && !original ? example : source?.files ?? [], [example, original, source]);
  const allCode = useMemo(() => {
    if (files.length === 1) return files[0].content;
    return files.map((f) => `/* ${f.path} */\n${f.content}`).join("\n\n");
  }, [files]);
  const prompt = (lang === "en" ? source?.promptEn : source?.promptZh) ?? source?.prompt ?? "";
  const payloadFailed = !!item && !!source && ((item.fileCount > 0 && !files.length) || (item.hasPrompt && !prompt));
  const retry = useCallback(() => {
    setRequest(undefined);
    setAttempt((v) => v + 1);
  }, []);
  useEffect(() => {
    if (!payloadFailed) return;
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [payloadFailed, retry]);
  return {
    source, files, allCode, prompt, payloadFailed, retry, hasExample: !!example, original,
    toggleOriginal: () => setOriginalId(original ? undefined : id + lang),
  };
}

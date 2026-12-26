import ts from "typescript";
import type { Plugin } from "vite";
import translations from "./locales/stage.en.json";
import translationsZh from "./locales/stage.zh.json";
import templateCopy from "./locales/templates.zh.json";
import sampleCopy from "./locales/samples.zh.json";

const english = new Map(Object.entries(translations));
// The upstream stepper ships Spanish accessibility text in both themes.
const stepLabels = new Map([
  ["(completado)", "(completed)"], ["(paso actual)", "(current step)"], ["(pendiente)", "(pending)"],
]);
const chinese = new Map(Object.entries(translationsZh));
// Once a JSX leaf becomes a JavaScript expression the JSX compiler can no
// longer decode its entities. Preserve the original punctuation on that path.
const entities = new Map([
  ["&apos;", "'"], ["&rsquo;", "’"], ["&lsquo;", "‘"], ["&quot;", '"'],
  ["&nbsp;", "\u00a0"], ["&amp;", "&"], ["&middot;", "·"], ["&rarr;", "→"],
  ["&ldquo;", "“"], ["&rdquo;", "”"], ["&mdash;", "—"], ["&ndash;", "–"],
  ["&uarr;", "↑"], ["&darr;", "↓"], ["&crarr;", "↵"], ["&lt;", "<"], ["&gt;", ">"],
]);
const templates = new Map(Object.entries(templateCopy));
const samples = new Map(Object.entries(sampleCopy));
// Announcements often choose a singular or plural noun in an interpolation.
// Restrict these short words to branches inside visible or spoken text. The
// same values frequently act as enum keys elsewhere in a demo.
const spokenWords = new Map(Object.entries({
  person: "人", people: "人", change: "项变更", changes: "项变更", release: "个版本", releases: "个版本",
  reaction: "条回应", reactions: "条回应", file: "个文件", files: "个文件", row: "行", rows: "行",
  field: "个字段", fields: "个字段", country: "个国家或地区", countries: "个国家或地区",
  option: "个选项", options: "个选项", invitation: "份邀请", invitations: "份邀请",
  maximum: "最大值", minimum: "最小值", Maximum: "最大值", Minimum: "最小值",
  ascending: "升序", descending: "降序", shown: "已显示", hidden: "已隐藏",
  connected: "已连接", disconnected: "已断开", granted: "已授权", revoked: "已撤销",
  path: "路径", "value of": "数值", "reserved for": "已预留给", "used by": "已用于",
  " needs": "需要", "s need": "需要",
  Increase: "增加", Decrease: "减少", Team: "团队", Studio: "工作室",
  message: "条消息", messages: "条消息", comment: "条评论", comments: "条评论",
  reply: "条回复", replies: "条回复", update: "项更新", updates: "项更新",
  ", including you": "，包括你", star: "星", stars: "星",
  Digit: "数字", Character: "字符", Collapse: "收起", Expand: "展开", copied: "复制",
  stroke: "笔", strokes: "笔", ", including yours": "，含你的回应",
  Open: "打开", Close: "关闭", Pin: "固定", Unpin: "取消固定", Error: "错误", Notification: "通知",
  latched: "已锁定", clear: "已解除", above: "高于", below: "低于",
  ", cited in the answer": "，已在回答中引用", ", not cited": "，未引用", ", on the frontier": "，位于前沿",
  ", taken": "，已售出", ", selected": "，已选中", ", available": "，可选",
  "arm this jack": "激活此接口", ", unpatched": "，未连接",
  required: "必选", "optional, excluded from the search": "可选，不参与查询", ", optional": "，可选",
  item: "项", items: "项",
}));
// Short labels used in gallery mounts are also common upstream.
for (const [zh, en] of english) {
  if (!chinese.has(en) && /^[A-Za-z][\w ]{2,30}$/.test(en)) chinese.set(en, zh);
}
// Leave explicitly chosen half-width katakana glyph sets in the ASCII art tools intact.
const hasLocalizedText = /[\p{Script=Han}\u30a0-\u30ff]/u;
const localeFormat = /^(?:NumberFormat|DateTimeFormat|RelativeTimeFormat|ListFormat|PluralRules|DisplayNames)$/;

const displayKey = /^(?:alt|aria-label|aria-description|aria-valuetext|placeholder|title|description|caption|summary|subtitle|heading|copy|hint|tooltip|text|label|subheading|message|actionLabel|helperText|emptyText|children|prompt|cta|loadingText|errorMessage|valueText|footer|body|detail|eyebrow|statusText|subtext|cancelText|submitLabel|confirmLabel|content|headline|tagline|question|answer|shortLabel|longLabel|meta|kicker|blurb|quote|lead|subline|desc|buttonText|emptyMessage|ariaLabel|\w+(?:Label|Text|Title|Placeholder|Hint|Heading|Description))$/i;

// A literal like "Open" can be an enum, an option value, a keyboard shortcut
// or a comparison operand. Only translate text in a display position.
function isMessageDictionary(node: ts.Node) {
  // Only values in explicit bundles of UI messages. Other object properties
  // in the same files can hold identifiers such as "sent" and "online".
  while (ts.isPropertyAssignment(node) || ts.isObjectLiteralExpression(node) || ts.isArrayLiteralExpression(node)) node = node.parent;
  return (ts.isVariableDeclaration(node) || ts.isBindingElement(node)) && ts.isIdentifier(node.name) &&
    /^(?:[A-Z_]*LABELS?|STATUS_WORD|default\w*(?:Messages|Labels)|statusText|phaseLabel|buttonLabel|labels)$/.test(node.name.text);
}

function isDisplayCopy(node: ts.Node): boolean {
  if (ts.isJsxText(node)) return true;
  let p = node.parent;
  // These examples pass display strings in custom props and arrays. Keep
  // option values, IDs and the underlying animation states in English.
  if (ts.isJsxAttribute(p) && /^(reveal|en)$/.test(p.name.getText()) &&
    p.getSourceFile().fileName.includes("/liquidglass-src/demos/")) return true;
  if (ts.isPropertyAssignment(p) && p.initializer === node &&
    /^(note|action)$/.test(p.name.getText()) && p.getSourceFile().fileName.includes("/liquidglass-src/demos/")) return true;
  if (ts.isArrayLiteralExpression(p) && ts.isVariableDeclaration(p.parent) &&
    ((p.parent.name.getText() === "STEPS" && p.getSourceFile().fileName.endsWith("/step-wheel/demo.tsx")) ||
     (p.parent.name.getText() === "files" && p.getSourceFile().fileName.endsWith("/glass-search-basic.tsx")))) return true;
  if (ts.isArrayLiteralExpression(p) && p.getSourceFile().fileName.endsWith("/submerged/demo.tsx")) return true;
  if (ts.isArrayLiteralExpression(p) && ts.isPropertyAssignment(p.parent) &&
      p.parent.name.getText() === "text" && p.getSourceFile().fileName.endsWith("/signal-type/demo.tsx")) return true;
  if (ts.isVariableDeclaration(p) && /^(LINES|WORDS)$/.test(p.name.getText()) &&
    /\/(emerge|swap-text)\/demo\.tsx$/.test(p.getSourceFile().fileName)) return true;
  if (ts.isBindingElement(p) && p.name.getText() === "word" &&
    p.getSourceFile().fileName.endsWith("/scribble-mark/demo.tsx")) return true;
  if ((ts.isArrayLiteralExpression(p) || ts.isPropertyAssignment(p)) &&
    p.getSourceFile().fileName.endsWith("/spimi/chat-thread/demo.tsx")) {
    const field = ts.isArrayLiteralExpression(p) ? p.parent : p;
    if (ts.isPropertyAssignment(field) && /^(q|a)$/.test(field.name.getText())) return true;
  }
  while (ts.isParenthesizedExpression(p) || (ts.isArrowFunction(p) && p.body === node) ||
    (ts.isConditionalExpression(p) && p.condition !== node) ||
    (ts.isBinaryExpression(p) && p.right === node &&
      [ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.AmpersandAmpersandToken]
        .includes(p.operatorToken.kind))) {
    node = p;
    p = p.parent;
  }
  if (ts.isJsxExpression(p)) {
    p = p.parent;
    if (ts.isJsxElement(p) || ts.isJsxFragment(p)) return true;
  }
  if (ts.isJsxAttribute(p)) return displayKey.test(p.name.getText()) ||
    (p.name.getText() === "name" && p.parent.parent.getSourceFile().fileName.endsWith("/badge-demo.tsx")
      && ts.isJsxSelfClosingElement(p.parent.parent) && p.parent.parent.tagName.getText() === "Service") ||
    (p.name.getText() === "phase" && p.getSourceFile().fileName.endsWith("/segmented-progress.tsx"));
  if (ts.isBinaryExpression(p) && p.right === node && p.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      ts.isPropertyAccessExpression(p.left) && p.left.name.text === "textContent") return true;
  if (ts.isCallExpression(p) && ts.isIdentifier(p.expression) &&
      /^(?:plural|setAnnounce|setAnnouncement|setLive|setTopHtml|setCaption|setValueText)$/.test(p.expression.text)) return true;
  if (ts.isCallExpression(p) && p.expression.getText() === "edgeAria" && p.arguments[1] === node) return true;
  if (ts.isReturnStatement(p) &&
      /\/(?:memory-ledger-decay|slider-chladni-tune|newsletter-cadence-rail|hachure-fall)\.tsx$/.test(p.getSourceFile().fileName)) return true;
  if (ts.isCallExpression(p) && p.expression.getText() === "setStatus" &&
      p.getSourceFile().fileName.endsWith("/streaming-retraction.tsx")) return true;
  if (ts.isPropertyAssignment(p) && p.initializer === node &&
      /^(online|offline|busy|error)$/.test(p.name.getText()) &&
      p.getSourceFile().fileName.endsWith("/status-dot.tsx")) return true;
  if (ts.isPropertyAssignment(p) && p.initializer === node && isMessageDictionary(p)) return true;
  if (ts.isPropertyAssignment(p) && p.initializer === node &&
      /^(group|action)$/.test(p.name.getText()) && p.getSourceFile().fileName.endsWith("/kbd-demo.tsx")) return true;
  if (ts.isArrayLiteralExpression(p) && isMessageDictionary(p)) return true;
  if (ts.isReturnStatement(p) && /\/(?:night-store|ascii-countdown)\.tsx$/.test(p.getSourceFile().fileName)) return true;
  if (ts.isVariableDeclaration(p) && ts.isIdentifier(p.name)) {
    // Most "status" variables are lookup keys, including defaults for a
    // missing slot. Only these three helpers build a sentence for display.
    if (p.name.text === "status") return /\/(?:integration-beam|date-range-picker|zipper-stall)\.tsx$/.test(p.getSourceFile().fileName);
    if (/^(?:noteCopy|dropCopy|recordLine|directionWord|goodnessWord|stateWord|readout|accLabel)$/.test(p.name.text)) return true;
  }
  if (ts.isTemplateSpan(p) && ts.isConditionalExpression(node) &&
      ts.isStringLiteral(node.whenTrue) && node.whenTrue.text === "paused") return true;
  return (ts.isPropertyAssignment(p) || ts.isBindingElement(p) || ts.isParameter(p) ||
    ts.isVariableDeclaration(p)) && p.initializer === node &&
    (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && displayKey.test(p.name.text);
}

// Some demos put their copy in small data fixtures, outside JSX. A word like
// "Home" in DEFAULT_TABS is user-facing, while event.key === "Home" must stay
// untouched. Allow individual words only in known presentation fields.
const sampleFields = new Set([
  "DEFAULT_TABS", "DEFAULT_GENRES", "DEFAULT_WORDS", "DEFAULT_NAV_ITEMS", "DEFAULT_ROLES", "DEFAULT_LABELS",
  "PALABRAS", "DAYS", "WEEKDAYS", "WEEKDAY_LABELS", "MONTHS", "TABS",
  "labels", "options", "cities", "tabs", "topics", "menus", "blogCategories", "badges", "tag",
  "team", "category", "role", "feature", "header", "badge", "day", "short", "axis", "tip", "h", "t",
  "when", "edited", "ago", "calm", "springy", "snappy", "playful", "new", "fixed", "improved",
  "deprecated", "paid", "due", "overdue", "done", "todo", "loading", "admin", "otp", "pending",
  "country", "name", "left", "edit", "resolve", "days", "hours", "minutes", "seconds", "top", "bottom",
  "env", "lines", "rings", "dots", "START", "DEFAULT_PHASES", "MONTH_NAMES", "dayFull", "studio", "sheets", "relay", "right",
  "DEFAULT_ROW_LABELS", "COLUMN_LABELS", "DEFAULT_REASONS", "sticker", "date", "did",
]);

function isSampleCopy(node: ts.Node, key: string) {
  if (!samples.has(key)) return false;
  let p = node.parent;
  if (ts.isLiteralTypeNode(p) || ts.isCaseClause(p)) return false;
  if (ts.isPropertyAssignment(p) && (p.name === node ||
      /^(?:id|key|code|value|className|type|href|src)$/.test(p.name.getText()))) return false;
  if (ts.isJsxAttribute(p)) return /^(?:idLine|note|highlight|line|keep)$/.test(p.name.getText());
  if (ts.isJsxExpression(p) && ts.isJsxAttribute(p.parent)) return false;
  // Sentences and phrases are individually curated, including comparisons
  // against display labels used to select an icon in the same demo.
  if (key.includes(" ")) return true;
  if (ts.isCallExpression(p) && p.expression.getText() === "country") return p.arguments[1] === node;
  if (key === "Initializing…" && ts.isCallExpression(p)) return p.expression.getText() === "useState";
  while (ts.isArrayLiteralExpression(p) || ts.isAsExpression(p) ||
         (ts.isConditionalExpression(p) && p.condition !== node)) p = p.parent;
  return (ts.isPropertyAssignment(p) || ts.isBindingElement(p) || ts.isParameter(p) ||
    ts.isVariableDeclaration(p)) && ts.isIdentifier(p.name) &&
    (sampleFields.has(p.name.text) || /(?:Label|Text|Title|Name)$/.test(p.name.text));
}

function localText(node: ts.StringLiteralLike | ts.JsxText, id: string) {
  const raw = node.text;
  const key = raw.trim().replace(/\s+/g, " ");
  if (!key) return;
  if (id.endsWith("/glass-badge-basic.tsx")) {
    if (key === "tr-TR") return "__stageLocale";
    if (key === "Kasım") return '""';
  }
  if (ts.isConditionalExpression(node.parent) && node.parent.condition !== node &&
      ts.isTemplateSpan(node.parent.parent) && isDisplayCopy(node.parent.parent.parent)) {
    const word = spokenWords.get(raw);
    if (word) return "(__stageEnglish ? " + JSON.stringify(raw) + " : " + JSON.stringify(word) + ")";
  }
  if (key === "en-US" && ts.isBindingElement(node.parent) && node.parent.name.getText() === "locale" &&
      /\/(?:calendar|date-range-picker|chat-thread|activity-heatmap|timeline)\.tsx$/.test(id)) return "__stageLocale";
  const fromChinese = hasLocalizedText.test(key);
  const sample = !fromChinese && isSampleCopy(node, key);
  const translated = key === "Balance" && id.endsWith("/picker-pareto-frontier.tsx") ? "均衡"
    : fromChinese ? english.get(key)
    : sample ? samples.get(key) : chinese.get(key) ?? samples.get(key);
  if (!translated) {
    if (fromChinese) throw new Error("Missing preview translation for “" + key + "” in " + id);
    return;
  }
  const spoken = id.endsWith("/ascii-countdown.tsx") && key === "Countdown";
  const countUnit = id.endsWith("/streaming-retraction.tsx") && (key === "word" || key === "words");
  const helperCopy = (id.endsWith("/signature-pad.tsx") && key === "Empty.") ||
    (id.endsWith("/sparkline.tsx") && key === "Latest") ||
    (id.endsWith("/button-retry-backoff.tsx") && key === "Ready") ||
    (id.endsWith("/button-cooldown-heat.tsx") && key === "ready") ||
    (id.endsWith("/otp-input.tsx") && ts.isConditionalExpression(node.parent) && /^(digit|character)s?$/.test(key)) ||
    (id.endsWith("/invite-field.tsx") && ts.isConditionalExpression(node.parent) && /^(invite|need)s?$/.test(key)) ||
    (id.endsWith("/reactions.tsx") && ts.isConditionalExpression(node.parent) && /^reactions?$/.test(key)) ||
    (id.endsWith("/donut-chart.tsx") && key === ". Press a segment to show or hide it") ||
    (id.endsWith("/plan-comparison.tsx") && ts.isConditionalExpression(node.parent) && /^(Team|Studio)$/.test(key));
  if (!fromChinese && !sample && !spoken && !countUnit && !helperCopy && !isDisplayCopy(node)) return;
  // JSX drops indentation around a line break. Keep literal spaces between
  // inline elements and in ordinary JavaScript strings.
  const start = raw.match(/^\s*/)?.[0] ?? "";
  const end = raw.match(/\s*$/)?.[0] ?? "";
  const jsx = ts.isJsxText(node);
  const left = jsx && start.includes("\n") ? "" : start;
  const right = jsx && end.includes("\n") ? "" : end;
  const display = stepLabels.get(key) ?? (jsx ? key : raw.trim());
  const original = left + (jsx || ts.isJsxAttribute(node.parent)
    ? display.replace(/&[a-z]+;/g, entity => entities.get(entity) ?? entity)
    : display) + right;
  const localized = left + translated + right;
  const [en, zh] = fromChinese ? [localized, original] : [original, localized];
  const expr = "__stageEnglish ? " + JSON.stringify(en) + " : " + JSON.stringify(zh);
  return jsx || ts.isJsxAttribute(node.parent) ? "{" + expr + "}" : "(" + expr + ")";
}

type Edit = [start: number, end: number, value: string];

// Some upstream components print state IDs directly. Localize only the final
// interpolation. Do not change the values used for matching, styling or events.
const eventResults = { success: "成功", failed: "失败", revoked: "已撤销" };
const invoiceStates = { Paid: "已付款", Overdue: "已逾期", Due: "待支付", Draft: "草稿" };
const categories = { Women: "女装", Men: "男装", Kids: "童装", Home: "家居" };
const avatarStates = { idle: "待机", working: "工作中", thinking: "思考中", waiting: "等待中", blocked: "受阻", done: "完成", paused: "已暂停" };
const displayedValues: Record<string, Record<string, Record<string, string>>> = {
  "glass-tabs-basic.tsx": { range: { day: "今天", week: "本周", month: "本月", year: "今年" } },
  "agent-face.tsx": { state: avatarStates },
  "fur-plush.tsx": { state: avatarStates },
  "table-demo.tsx": { "c.getValue()": invoiceStates },
  "pagination-demo.tsx": { "row.status": invoiceStates },
  "command-palette-demo.tsx": { "issue.status": { Todo: "待办", "In progress": "进行中", "In review": "评审中", Done: "已完成" } },
  "scroll-area-demo.tsx": { "e.kind": { merged: "已合并", review: "评审", comment: "评论", deploy: "部署", issue: "问题" } },
  "avatar.tsx": { status: { online: "在线", offline: "离线" } },
  "tacho-disc.tsx": { "ev.result": eventResults, "activeEvent.result": eventResults },
  "running-belay.tsx": { "s.status": { pending: "等待中", active: "进行中", passed: "已通过", failed: "失败" } },
  "roadmap-vote.tsx": { "item.status": { Planned: "已计划", "In progress": "进行中", "Under review": "评审中" } },
  "flyball-throttle.tsx": { "band.toUpperCase()": { CLOSED: "关闭", HOT: "过热", CALM: "平稳" } },
  "dot-graph-card.tsx": { "t.charAt(0).toUpperCase() + t.slice(1)": { Daily: "按日", Weekly: "按周", Monthly: "按月" } },
  "cell-to-card-calendar-expansion.tsx": {
    "t.toUpperCase()": { MON: "周一", TUE: "周二", WED: "周三", THU: "周四", FRI: "周五", SAT: "周六", SUN: "周日" },
  },
};

// Only change the literal pieces of a template. Each original expression still
// runs exactly once, in order, with the same escaping and any nested formatting.
function localTemplate(node: ts.TemplateExpression, edits: Edit[], includeHelpers: boolean) {
  if (ts.isTaggedTemplateExpression(node.parent)) return;
  const key = node.head.text + node.templateSpans.map((span, i) => "{" + i + "}" + span.literal.text).join("");
  // Curated sentences also occur in helper functions and nested templates.
  // Generic layouts like "{0} {1}" still require a known display position.
  if (!isDisplayCopy(node) && !includeHelpers && !/[a-z]{2}/i.test(key)) return;
  const text = key === "{0} {1}{2}" && node.getSourceFile().fileName.endsWith("/ascii-countdown.tsx")
    ? "{0}{1}{2}" : templates.get(key);
  if (!text) return;
  const parts = text.split(/\{\d+\}/g);
  if (parts.length !== node.templateSpans.length + 1 ||
      [...text.matchAll(/\{(\d+)\}/g)].some((match, i) => Number(match[1]) !== i)) {
    throw new Error("Mismatched placeholders in " + key);
  }
  const pieces = [node.head, ...node.templateSpans.map(s => s.literal)];
  pieces.forEach((literal, i) => {
    if (literal.text === parts[i]) return;
    edits.push([literal.getStart() + 1, literal.end - (i + 1 === parts.length ? 1 : 2),
      "${__stageEnglish ? " + JSON.stringify(literal.text) + " : " + JSON.stringify(parts[i]) + "}"]);
  });
  for (const { expression } of node.templateSpans) {
    if (ts.isConditionalExpression(expression) && [expression.whenTrue, expression.whenFalse]
        .every(value => ts.isStringLiteral(value) && /^(s|es)?$/i.test(value.text))) {
      edits.push([expression.getStart(), expression.end, '(__stageEnglish ? (' + expression.getText() + ') : "")']);
    }
  }
}

/**
 * Translate the literals in the isolated preview build, never the source payload.
 * This also covers initial state, split-letter animations, canvas text and portals.
 * Do not scan or mutate the rendered DOM (especially user input).
 */
export function previewLocale(): Plugin {
  return {
    name: "preview-locale",
    enforce: "pre",
    transform(code, id) {
      if (!/-src\/.*\.tsx?$/.test(id) || id.includes("/node_modules/")) return;
      const file = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, true);
      const edits: Edit[] = [];
      const values = displayedValues[id.slice(id.lastIndexOf("/") + 1)];
      const shopping = /\/(shopper-onboarding-wizard|pixel-perfect-shop-onboarding)\.tsx$/.test(id);
      const includeHelpers = shopping || /\/(?:ascii-countdown|semaphore|night-store)\.tsx$/.test(id);
      function visit(node: ts.Node) {
        if (ts.isTemplateExpression(node)) localTemplate(node, edits, includeHelpers);
        const jsxValue = ts.isJsxExpression(node) && ts.isJsxElement(node.parent);
        if (((values && (ts.isTemplateSpan(node) || jsxValue)) || (shopping && jsxValue)) && node.expression) {
          const expr = node.expression;
          const value = expr.getText(file);
          const labels = shopping && (value === "w.n" || value === "t") ? categories
            : values && Object.hasOwn(values, value) ? values[value] : undefined;
          if (labels) {
            // Preserve user-entered tags. A table getter must run only once.
            const passthrough = shopping && value === "t" ? "__stageEnglish || i >= who.length" : "__stageEnglish";
            const translated = `((v) => (${JSON.stringify(labels)}[v] ?? v))(${value})`;
            edits.push([expr.getStart(), expr.end, `(${passthrough} ? ${value} : ${translated})`]);
          }
        }
        // Only override the *default* locale. Explicit locale choices belong to the demo.
        if ((ts.isNewExpression(node) || ts.isCallExpression(node)) &&
            ts.isPropertyAccessExpression(node.expression)) {
          const target = node.expression;
          const isIntl = target.expression.getText(file) === "Intl" && localeFormat.test(target.name.text);
          const isDate = /^toLocale(Date|Time)?String$/.test(target.name.text);
          const args = node.arguments;
          if ((isIntl || isDate) && args) {
            if (!args.length) edits.push([args.pos, args.pos, "__stageLocale"]);
            else if (/^(undefined|\[\])$/.test(args[0].getText(file))) {
              edits.push([args[0].getStart(file), args[0].end, "__stageLocale"]);
            } else if (ts.isStringLiteral(args[0]) && args[0].text === "en-US" &&
                (isDate || target.name.text === "DateTimeFormat") &&
                args[1] && (/month:\s*["'](?:short|long)["']/.test(args[1].getText(file))
                  || id.endsWith("/brush-chart.tsx"))) {
              edits.push([args[0].getStart(file), args[0].end, "__stageLocale"]);
            } else if (ts.isIdentifier(args[0]) || ts.isAsExpression(args[0])) {
              const locale = args[0];
              edits.push([locale.getStart(file), locale.end, `(${locale.getText(file)}) ?? __stageLocale`]);
            }
          }
        }
        if (ts.isStringLiteralLike(node) || ts.isJsxText(node)) {
          if (shopping && ts.isStringLiteral(node) && ts.isArrayLiteralExpression(node.parent) &&
              /^(Linen|Sneakers|Minimal|Streetwear|Denim|Ethnic|Workwear|Athleisure|Pastels|Vintage|Monochrome|Boho)$/.test(node.text)) {
            edits.push([node.getStart(), node.end, `(__stageEnglish ? ${node.getText()} : ${JSON.stringify(samples.get(node.text))})`]);
            return;
          }
          const text = localText(node, id);
          if (text) edits.push([ts.isJsxText(node) ? node.pos : node.getStart(file), node.end, text]);
          return;
        }
        ts.forEachChild(node, visit);
      }
      visit(file);
      const posters = id.endsWith("/interactive-card-sphere.tsx");
      if (!edits.length && !posters) return;
      for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) {
        code = code.slice(0, start) + value + code.slice(end);
      }
      // Keep the status IDs that select segment colors. Only the tooltip and
      // screen reader summary should display translated status names.
      if (id.endsWith("/semaphore.tsx")) {
        code = code.replace('${n} ${status}', '${n} ${__statusText(status)}')
          .replace('latest?.status ?? "none"', '__statusText(latest?.status ?? "none")')
          .replace('{chipSegment.status}', '{__statusText(chipSegment.status)}');
        code += `\nfunction __statusText(value: string) {
          const labels: Record<string, string> = { operational: "运行正常", degraded: "性能下降", incident: "故障", empty: "无数据", none: "无" };
          return __stageEnglish ? value : (labels[value] ?? value);
        }\n`;
      }
      // The card sphere builds its posters with HTML template literals.
      if (posters) {
        code = code.replace(">Where design<br>meets code<", '>${__stageEnglish ? "Where design<br>meets code" : "设计与<br>代码相遇"}<')
          .replace(">Copy.<br>Paste.<br>", '>${__stageEnglish ? "Copy.<br>Paste." : "复制。<br>粘贴。"}<br>')
          .replace(">Ship.</span>", '>${__stageEnglish ? "Ship." : "发布。"}</span>');
      }
      return {
        code: `import {stageEnglish as __stageEnglish, stageLocale as __stageLocale} from "@/lib/stage-i18n";\n${code}`,
        map: null,
      };
    },
  };
}

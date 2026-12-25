/**
 * Lightweight runtime sample-text translator for isolated preview stages when `?lang=en`.
 * Keeps Chinese mounts intact while ensuring 100% pure English previews in English mode.
 */

const EXACT_MAP: Record<string, string> = {
  "通知": "Notice",
  "提醒": "Reminder",
  "构建完成": "Build complete",
  "预览已经可以打开。": "Preview is ready to open.",
  "预览可以打开。": "Preview is ready to open.",
  "还有一项待核对": "One item pending review",
  "许可声明写在来源页。": "License notice is listed on the provenance page.",
  "标题": "Title",
  "示例": "Sample",
  "第二项": "Second item",
  "另一项": "Another option",
  "预览": "Preview",
  "预览文字": "Preview text",
  "输入": "Type here…",
  "输入名字": "Enter name",
  "输入关键词…": "Search keywords…",
  "名字": "Name",
  "角色": "Role",
  "城市": "City",
  "方案": "Plan",
  "标签": "Tags",
  "选择": "Select",
  "操作": "Actions",
  "复制": "Copy",
  "放到剪贴板": "Copy to clipboard",
  "重命名": "Rename",
  "删除": "Delete",
  "归档": "Archive",
  "保存": "Save",
  "已保存": "Saved",
  "草稿已保存": "Draft saved",
  "草稿留在这台机器上。": "Draft saved locally on this device.",
  "已发送": "Sent",
  "失败": "Failed",
  "成功": "Success",
  "默认": "Default",
  "弹出提示": "Show Toast",
  "文件超过 10 MB。": "File exceeds 10 MB.",
  "48.00 给林夏": "$48.00 to Maya",
  "没传上去": "Upload failed",
  "林夏": "Maya Lin",
  "周宁": "Noah Zhou",
  "阿禾": "Alex He",
  "研究员": "Researcher",
  "写作者": "Writer",
  "复核": "Reviewer",
  "设计": "Design",
  "工程": "Engineering",
  "助手": "Assistant",
  "本周": "This week",
  "上月": "Last month",
  "本月": "This month",
  "访问": "Visits",
  "转化": "Conversion",
  "停留": "Avg. time",
  "升到 18.2K": "Up to 18.2K",
  "降了 1.4%": "Down 1.4%",
  "2 分 10 秒": "2m 10s",
  "发布这一版？": "Ship this release?",
  "免费组件已经核对过许可。": "Open-source licenses have been verified.",
  "发布": "Publish",
  "再看一眼": "Review again",
  "关掉实验？": "End experiment?",
  "只有 3% 的人用过。": "Used by only 3% of visitors.",
  "关掉": "Turn off",
  "保留": "Keep",
  "这段预览能折叠吗？": "Can this preview collapse?",
  "可以。点开就能看到细节。": "Yes. Expand it to inspect the details.",
  "已整理": "Organized",
  "保留原文": "Preserved original copy",
  "补了一句说明": "Added a short note",
  "预览好了吗？": "Is the preview ready?",
  "这段能再短一点吗？": "Can we make this shorter?",
  "1 小时前": "1h ago",
  "2 分钟前": "2m ago",
  "全部": "All",
  "只看提及": "Mentions only",
  "关闭": "Off",
  "首页": "Home",
  "收件": "Inbox",
  "日历": "Calendar",
  "搜索": "Search",
  "概览": "Overview",
  "细节": "Details",
  "记录": "Logs",
  "参数": "Props",
  "日志": "Activity",
  "第一页，用来看标签。": "First tab content preview.",
  "第一页，用来看轨道和标签。": "First tab — inspect the cable track.",
  "第二页内容。": "Second tab content.",
  "第三页内容。": "Third tab content.",
  "第一页标签内容": "Overview tab content",
  "第二页参数配置": "Configuration options",
  "第三页更新记录": "Changelog entries",
  "第一段说明": "First section details",
  "第二段说明": "Second section details",
  "这是一段用来预览排版的示例文字。": "Sample paragraph text for previewing typography.",
  "第二段用来占位的说明。": "Secondary placeholder description text.",
  "信号中断": "SIGNAL LOST",
  "解码完成": "DECODED",
  "正在写入": "Writing…",
  "已经就位": "Ready",
  "可以复制": "Copy ready",
  "沪指": "S&P",
  "深成": "NDX",
  "恒生 · 平稳": "DOW · FLAT",
  "北窗": "Northwind",
  "山南": "Southpeak",
  "澄海": "Clearbay",
  "青田": "Greenfield",
  "白露": "Dewpoint",
  "杭州": "San Francisco",
  "苏州": "Tokyo",
  "周一": "Mon",
  "周二": "Tue",
  "周三": "Wed",
  "一": "M",
  "二": "T",
  "三": "W",
  "今年": "This year",
  "去年": "Last year",
  "直接": "Direct",
  "推荐": "Referral",
  "产品": "Product",
  "支持": "Support",
  "服务": "Services",
  "其他": "Other",
  "工单": "Tickets",
  "活跃": "Active",
  "气温": "Temp",
  "收入": "Revenue",
  "发电": "Energy",
  "水电": "Hydro",
  "风电": "Wind",
  "北城": "North",
  "南城": "South",
  "提交": "Commits",
  "用量": "Usage",
  "空间": "Storage",
  "文档": "Docs",
  "图片": "Images",
  "说明": "Notes",
  "动态": "Activity",
  "进度": "Progress",
  "成员": "Members",
  "填写": "Details",
  "确认": "Confirm",
  "名字和邮箱": "Name and email",
  "看一眼再提交": "Review before submitting",
  "合并了预览": "Merged preview",
  "打开了目录": "Opened catalog",
  "目录已更新": "Catalog updated",
  "查看": "View",
  "距离发布": "Until launch",
  "月活用户": "Monthly Active",
  "营收": "Revenue",
  "价格": "Price",
  "反应": "Reactions",
  "喜欢": "Like",
  "心": "Heart",
  "把句子慢慢展开": "Reveal the sentence line by line",
  "进入视野的标题": "Headline reveals on view",
  "第一周": "Week 1",
  "第二周": "Week 2",
  "第三周": "Week 3",
  "查了一下公开文档": "Checked public documentation",
  "思考": "Thinking",
  "一步": "Step 1",
  "列": "Column",
  "源集 · 实时预览": "Yuanji · Live Preview",
  "源集 · 开源 UI 美学": "Yuanji · Open-Source UI",
  "源集组件预览": "Component Preview",
  "交互示例": "Interactive Demo",
  "快速上手": "Quick Start",
  "动效细节": "Motion Craft",
  "开源可追溯": "Open Source",
  "第一段交互内容预览。": "Interactive content preview.",
  "轻量、流畅、无多余依赖。": "Lightweight, smooth, zero bloat.",
  "弹簧阻尼曲线平滑过渡。": "Critically damped spring motion.",
  "遵循物理运动节奏。": "Built around natural physics.",
  "所有代码保留完整 MIT 声明。": "Full MIT attribution preserved.",
  "一键复制到项目中。": "Copy directly into your project.",
  "默认方案": "Default",
  "专业方案": "Pro",
  "极简模式": "Minimal",
  "准备": "Prepare",
  "构建": "Build",
  "完成": "Done",
  "克制": "Crafted",
  "锋利": "Sharp",
  "流畅": "Fluid",
  "开源": "Open",
  "系统": "System",
  "工具": "Tools",
  "对话": "Chat",
};

const PARTIAL_PAIRS: Array<[string, string]> = Object.entries(EXACT_MAP)
  .filter(([k]) => k.length >= 2)
  .sort((a, b) => b[0].length - a[0].length);

const HAS_CJK = /[\u4e00-\u9fff]/;

function translateText(text: string): string {
  if (!text || !HAS_CJK.test(text)) return text;
  const trimmed = text.trim();
  if (EXACT_MAP[trimmed]) {
    return text.replace(trimmed, EXACT_MAP[trimmed]);
  }
  let out = text;
  for (let i = 0; i < PARTIAL_PAIRS.length; i++) {
    const [zh, en] = PARTIAL_PAIRS[i];
    if (out.includes(zh)) {
      out = out.split(zh).join(en);
      if (!HAS_CJK.test(out)) return out;
    }
  }
  return out;
}

function walkAndTranslate(root: Node) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const val = node.nodeValue;
    if (val && HAS_CJK.test(val)) {
      const next = translateText(val);
      if (next !== val) node.nodeValue = next;
    }
    node = walker.nextNode();
  }
  if (root instanceof Element) {
    const els = root.querySelectorAll("[placeholder],[aria-label],[title]");
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      for (const attr of ["placeholder", "aria-label", "title"]) {
        const v = el.getAttribute(attr);
        if (v && HAS_CJK.test(v)) {
          const next = translateText(v);
          if (next !== v) el.setAttribute(attr, next);
        }
      }
    }
  }
}

export function enableStageEn(root: HTMLElement) {
  if (new URLSearchParams(location.search).get("lang") !== "en") return;
  document.documentElement.lang = "en";
  let scheduled = false;
  const run = () => {
    scheduled = false;
    walkAndTranslate(root);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(run);
  };
  const observer = new MutationObserver(schedule);
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  setTimeout(run, 30);
  setTimeout(run, 180);
  setTimeout(run, 600);
}

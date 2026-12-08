import { SuperDoc } from "superdoc";
import "superdoc/style.css";

type MountOptions = {
  toolbarEl: HTMLElement;
  editorEl: HTMLElement;
  html?: string;
  title?: string;
  userName?: string;
  onChange?: (html: string) => void;
  onReady?: () => void;
  onError?: (error: unknown) => void;
};

type KeepSuperDocBridge = {
  mount: (options: MountOptions) => Promise<void>;
  destroy: () => void;
  getHTML: () => string;
  isReady: () => boolean;
  focus: () => void;
  _instance?: () => SuperDoc | null;
};

type DocApi = {
  get: (input?: object) => unknown | Promise<unknown>;
  getHtml: (input?: object) => string | Promise<string>;
  clearContent: (input?: object) => unknown | Promise<unknown>;
  replace: (input: object) => unknown | Promise<unknown>;
  htmlToFragment: (input: { html: string }) =>
    | { fragment?: unknown }
    | Promise<{ fragment?: unknown }>;
};

declare global {
  interface Window {
    KeepSuperDoc?: KeepSuperDocBridge;
  }
}

let instance: SuperDoc | null = null;
let ready = false;
let changeTimer: ReturnType<typeof setTimeout> | null = null;
let lastOptions: MountOptions | null = null;
let lastHtml = "";

function strokeIcon(paths: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

/** Lucide-style stroke icons — replaces Font Awesome solids. */
const TOOLBAR_ICONS: Record<string, string> = {
  undo: strokeIcon('<path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7.7L3 7"/>'),
  redo: strokeIcon('<path d="M21 7v6h-6"/><path d="M21 13a9 9 0 1 1-3-7.7L21 7"/>'),
  paintbrush: strokeIcon('<path d="m14.6 3.5 5.9 5.9"/><path d="M9.5 8.5 19 18"/><path d="M3 21c3-1 5-3 6.5-5.5L14 10 9 5 3.5 10.5C1 14 2 18 3 21z"/>'),
  bold: strokeIcon('<path d="M6 4h8a4 4 0 0 1 0 8H6z"/><path d="M6 12h9a4 4 0 0 1 0 8H6z"/>'),
  italic: strokeIcon('<line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/>'),
  underline: strokeIcon('<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>'),
  link: strokeIcon('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  alignLeft: strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/>'),
  alignCenter: strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'),
  alignRight: strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/>'),
  alignJustify: strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'),
  bulletList: strokeIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><circle cx="5" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="18" r="1.2" fill="currentColor" stroke="none"/>'),
  numberedList: strokeIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),
  image: strokeIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.5-3.5a2 2 0 0 0-3 0L5 21"/>'),
  table: strokeIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>'),
  search: strokeIcon('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  // public aliases accepted by ui.toolbar.icons
  "linked-style": strokeIcon('<path d="m14.6 3.5 5.9 5.9"/><path d="M9.5 8.5 19 18"/><path d="M3 21c3-1 5-3 6.5-5.5L14 10 9 5 3.5 10.5C1 14 2 18 3 21z"/>'),
  "bullet-list": strokeIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><circle cx="5" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="18" r="1.2" fill="currentColor" stroke="none"/>'),
  "numbered-list": strokeIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),
  "align-left": strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/>'),
  "align-center": strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'),
  "align-right": strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/>'),
  "align-justify": strokeIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'),
};

const TOOLBAR = {
  container: "",
  items: {
    left: ["undo", "redo"],
    center: [
      "linked-style",
      "bold",
      "italic",
      "underline",
      "link",
      "text-align",
      "bullet-list",
      "numbered-list",
      "image",
      "table",
    ],
    right: ["search"],
  },
  icons: TOOLBAR_ICONS,
  responsiveTo: "container" as const,
  // SuperDoc force-hides redo/linked-style under sm/xl when overflow=menu.
  overflow: "visible" as const,
};

function stripScripts(html: string): string {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

function getDoc(): DocApi | null {
  const editor = (
    instance as {
      activeEditor?: { doc?: DocApi };
    }
  )?.activeEditor;
  return editor?.doc || null;
}

async function readHtmlAsync(): Promise<string> {
  const doc = getDoc();
  if (!doc || typeof doc.getHtml !== "function") return lastHtml;
  try {
    const html = await Promise.resolve(doc.getHtml({}));
    if (typeof html === "string" && html.trim()) {
      lastHtml = html;
      return html;
    }
  } catch {
    /* ignore */
  }
  return lastHtml;
}

function readHtml(): string {
  return lastHtml;
}

function emitChange(onChange?: (html: string) => void) {
  if (!onChange) return;
  if (changeTimer) clearTimeout(changeTimer);
  changeTimer = setTimeout(() => {
    void readHtmlAsync().then((html) => {
      if (html) onChange(html);
    });
  }, 280);
}

async function replaceDocumentHtml(html: string): Promise<void> {
  const doc = getDoc();
  if (!doc) return;
  const clean = stripScripts(html);
  if (!clean.trim()) return;

  await Promise.resolve(doc.clearContent({}));
  const info = (await Promise.resolve(doc.get({}))) as {
    body?: Array<{
      kind?: string;
      paragraphIds?: { paraId?: string };
    }>;
  };
  const first = Array.isArray(info?.body) ? info.body[0] : null;
  const nodeId = first?.paragraphIds?.paraId;
  if (!nodeId) return;

  const converted = await Promise.resolve(doc.htmlToFragment({ html: clean }));
  const fragment = converted && (converted as { fragment?: unknown }).fragment;
  if (!fragment) return;

  await Promise.resolve(
    doc.replace({
      target: { kind: "block", nodeType: first?.kind || "paragraph", nodeId },
      content: fragment,
    }),
  );
  lastHtml = (await readHtmlAsync()) || clean;
}

function handleImageUpload(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const type = (file.type || "").toLowerCase();
    const ok =
      type === "image/png" ||
      type === "image/jpeg" ||
      type === "image/jpg" ||
      type === "image/webp" ||
      type === "image/gif" ||
      /\.(png|jpe?g|webp|gif)$/i.test(file.name || "");
    if (!ok) {
      reject(new Error("Use PNG, JPEG, WebP ou GIF."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () =>
      reject(reader.error || new Error("Não foi possível ler a imagem."));
    reader.readAsDataURL(file);
  });
}

async function mount(options: MountOptions): Promise<void> {
  destroy();
  lastOptions = options;
  ready = false;
  lastHtml = stripScripts(options.html || "");
  options.toolbarEl.innerHTML = "";
  options.editorEl.innerHTML = "";
  options.editorEl.classList.add("keep-superdoc-host");
  options.toolbarEl.classList.add("keep-superdoc-toolbar");
  if (!options.toolbarEl.id) options.toolbarEl.id = "keep-superdoc-toolbar";
  if (!options.editorEl.id) options.editorEl.id = "keep-superdoc-editor";

  const toolbar = {
    ...TOOLBAR,
    container: `#${options.toolbarEl.id}`,
  };

  const html = lastHtml;

  await new Promise<void>((resolve, reject) => {
    try {
      instance = new SuperDoc({
        selector: `#${options.editorEl.id}`,
        document: "/keep-editor-base.docx",
        documentMode: "editing",
        user: {
          name: options.userName || "Keep",
          email: "editor@keep.local",
        },
        locale: "pt-BR",
        handleImageUpload,
        // Article surface, not Word print pages.
        viewOptions: { layout: "web" },
        layoutEngineOptions: { flowMode: "semantic" },
        rulers: false,
        ui: { toolbar, ruler: false },
        onReady: () => {
          void (async () => {
            try {
              if (html) await replaceDocumentHtml(html);
              ready = true;
              options.onReady?.();
              emitChange(options.onChange);
              resolve();
            } catch (error) {
              options.onError?.(error);
              ready = true;
              resolve();
            }
          })();
        },
        onContentError: ({ error }: { error: unknown }) => {
          options.onError?.(error);
          reject(error instanceof Error ? error : new Error(String(error)));
        },
        onException: ({ error }: { error: unknown }) => {
          options.onError?.(error);
        },
      } as ConstructorParameters<typeof SuperDoc>[0]);

      const ed = options.editorEl;
      ed.addEventListener("input", () => emitChange(options.onChange));
      ed.addEventListener("keyup", () => emitChange(options.onChange));
      ed.addEventListener("mouseup", () => emitChange(options.onChange));
    } catch (error) {
      options.onError?.(error);
      reject(error);
    }
  });
}

function destroy() {
  ready = false;
  if (changeTimer) {
    clearTimeout(changeTimer);
    changeTimer = null;
  }
  if (instance && typeof (instance as { destroy?: () => void }).destroy === "function") {
    try {
      (instance as { destroy: () => void }).destroy();
    } catch {
      /* ignore */
    }
  }
  instance = null;
  if (lastOptions) {
    lastOptions.toolbarEl.innerHTML = "";
    lastOptions.editorEl.innerHTML = "";
  }
  lastOptions = null;
}

window.KeepSuperDoc = {
  mount,
  destroy,
  getHTML: readHtml,
  isReady: () => ready,
  focus: () => {
    try {
      (instance as { activeEditor?: { focus?: () => void } })?.activeEditor?.focus?.();
    } catch {
      /* ignore */
    }
  },
  _instance: () => instance,
};

export {};

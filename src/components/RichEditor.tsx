"use client";

import { useEffect, useRef } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

// Edytor wizualny jak w zwykłym edytorze tekstu: pogrubienie, kursywa, nagłówek, listy, linki.
export function RichEditor({ value, onChange, minHeight = 140 }: { value: string; onChange: (html: string) => void; minHeight?: number }) {
  // Edytor po wczytaniu sam porządkuje HTML — to nie jest zmiana. Zapisujemy tylko to, co zmienił człowiek.
  const base = useRef("");
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [3] }, code: false, codeBlock: false, link: { openOnClick: false, autolink: true } })],
    content: value,
    immediatelyRender: false,
    onCreate: ({ editor }) => {
      base.current = editor.getHTML();
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (html !== base.current) onChange(html);
    },
    editorProps: { attributes: { class: "rich px-3 py-2.5 outline-none", style: `min-height:${minHeight}px` } },
  });

  // „Anuluj” i „Przywróć oryginał” zmieniają wartość z zewnątrz — wtedy podmieniamy treść edytora.
  useEffect(() => {
    if (!editor || value === editor.getHTML()) return;
    editor.commands.setContent(value, { emitUpdate: false });
    base.current = editor.getHTML();
  }, [value, editor]);

  return (
    <div className="mt-1.5 overflow-hidden rounded-xl border border-line bg-paper focus-within:ring-2 focus-within:ring-ink/20">
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const btn = (active: boolean) => `h-8 min-w-8 rounded-md px-2 text-sm ${active ? "bg-ink text-cream" : "hover:bg-peach"}`;
  function link() {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Adres linku (puste — usuń link)", prev || "https://");
    if (url === null) return;
    if (!url.trim()) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  }
  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-line bg-cream px-1.5 py-1">
      <button type="button" title="Pogrubienie" onClick={() => editor.chain().focus().toggleBold().run()} className={`${btn(editor.isActive("bold"))} font-bold`}>B</button>
      <button type="button" title="Kursywa" onClick={() => editor.chain().focus().toggleItalic().run()} className={`${btn(editor.isActive("italic"))} italic`}>I</button>
      <button type="button" title="Podkreślenie" onClick={() => editor.chain().focus().toggleUnderline().run()} className={`${btn(editor.isActive("underline"))} underline`}>U</button>
      <span className="mx-1 h-5 w-px bg-line" />
      <button type="button" title="Nagłówek" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`${btn(editor.isActive("heading"))} font-semibold`}>H</button>
      <button type="button" title="Lista punktowana" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btn(editor.isActive("bulletList"))}>• Lista</button>
      <button type="button" title="Lista numerowana" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btn(editor.isActive("orderedList"))}>1. Lista</button>
      <button type="button" title="Link" onClick={link} className={btn(editor.isActive("link"))}>🔗 Link</button>
      <span className="mx-1 h-5 w-px bg-line" />
      <button type="button" title="Cofnij" onClick={() => editor.chain().focus().undo().run()} className={btn(false)}>↶</button>
      <button type="button" title="Ponów" onClick={() => editor.chain().focus().redo().run()} className={btn(false)}>↷</button>
    </div>
  );
}

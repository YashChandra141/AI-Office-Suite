"use client";

import { type ChangeEvent, useRef, useState } from "react";
import { Download, FileUp, Type } from "lucide-react";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { Button } from "@/components/ui/button";

type EditorFont = "default" | "devanagari" | "krutidev";

const fontOptions: Array<{ value: EditorFont; label: string; family: string }> = [
  {
    value: "default",
    label: "Default / Unicode",
    family: "var(--font-sans)",
  },
  {
    value: "devanagari",
    label: "Noto Sans Devanagari",
    family: "var(--font-devanagari), var(--font-sans)",
  },
  {
    value: "krutidev",
    label: "Kruti Dev 010",
    family:
      '"Kruti Dev 010", "Kruti Dev", "KrutiDev", var(--font-devanagari), serif',
  },
];

const defaultDocument = `
  <h1>नया दस्तावेज़</h1>
  <p>यहाँ लिखना शुरू करें। आप हिंदी, English या Kruti Dev text paste कर सकते हैं।</p>
`;

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function htmlToPlainText(html: string) {
  const element = document.createElement("div");
  element.innerHTML = html;
  return element.innerText.trim();
}

export function WordWorkspace() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [font, setFont] = useState<EditorFont>("default");
  const [status, setStatus] = useState(
    "Ready. Supports .docs, .html, .txt and .docx import.",
  );

  const selectedFont = fontOptions.find((option) => option.value === font);

  function runCommand(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  }

  function getEditorHtml() {
    return editorRef.current?.innerHTML || "";
  }

  async function importDocument(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase();

    try {
      if (extension === "docx") {
        const mammoth = await import("mammoth/mammoth.browser");
        const result = await mammoth.convertToHtml({
          arrayBuffer: await file.arrayBuffer(),
        });
        if (editorRef.current) {
          editorRef.current.innerHTML = result.value || "";
        }
        setStatus(`Imported ${file.name}`);
      } else if (extension === "txt") {
        const text = await file.text();
        if (editorRef.current) {
          editorRef.current.innerHTML = `<p>${escapeHtml(text).replaceAll(
            "\n",
            "<br />",
          )}</p>`;
        }
        setStatus(`Imported ${file.name}`);
      } else if (extension === "docs" || extension === "html") {
        if (editorRef.current) {
          editorRef.current.innerHTML = await file.text();
        }
        setStatus(`Imported ${file.name}`);
      } else {
        setStatus("Unsupported file. Use .docx, .docs, .html or .txt.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Could not import this document.");
    } finally {
      event.target.value = "";
    }
  }

  function exportDocs() {
    const html = getEditorHtml();
    downloadBlob(new Blob([html], { type: "text/html" }), "document.docs");
    setStatus("Exported document.docs");
  }

  async function exportDocx() {
    const text = htmlToPlainText(getEditorHtml());
    const lines = text ? text.split(/\n+/) : [" "];
    const doc = new Document({
      sections: [
        {
          children: lines.map(
            (line) =>
              new Paragraph({
                children: [new TextRun(line || " ")],
              }),
          ),
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    downloadBlob(blob, "document.docx");
    setStatus("Exported document.docx");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="border-b border-border px-4 py-3 md:px-6">
        <h1 className="text-lg font-semibold tracking-tight">Word</h1>
        <p className="text-sm text-muted-foreground">
          Write in English, Unicode Hindi or pasted Kruti Dev text. Import
          .docx/.docs and export .docx/.docs.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-card px-4 py-2 md:px-6">
        <Button type="button" variant="outline" size="sm" onClick={() => runCommand("bold")}>
          Bold
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => runCommand("italic")}>
          Italic
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => runCommand("underline")}
        >
          Underline
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => runCommand("insertUnorderedList")}
        >
          Bullets
        </Button>
        <label className="flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1 text-sm">
          <Type className="size-4 text-muted-foreground" />
          <select
            value={font}
            onChange={(event) => setFont(event.target.value as EditorFont)}
            className="bg-transparent outline-none"
          >
            {fontOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-[0.8rem] font-medium hover:bg-muted">
          <FileUp className="size-3.5" />
          Import
          <input
            type="file"
            accept=".docx,.docs,.html,.txt"
            className="sr-only"
            onChange={importDocument}
          />
        </label>
        <Button type="button" variant="outline" size="sm" onClick={exportDocs}>
          <Download className="size-3.5" />
          .docs
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={exportDocx}>
          <Download className="size-3.5" />
          .docx
        </Button>
      </div>

      <main className="min-h-0 flex-1 overflow-auto bg-muted/30 p-4 md:p-8">
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="mx-auto min-h-[70vh] max-w-4xl rounded-xl border border-border bg-background p-6 text-base leading-8 shadow-sm outline-none md:p-10"
          style={{ fontFamily: selectedFont?.family }}
          dangerouslySetInnerHTML={{ __html: defaultDocument }}
        />
        <p className="mx-auto mt-3 max-w-4xl text-xs text-muted-foreground">
          {status} Kruti Dev works when the Kruti Dev font is installed on the
          computer or when legacy Kruti Dev text is pasted.
        </p>
      </main>
    </div>
  );
}

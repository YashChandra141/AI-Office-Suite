"use client";

import {
  type ChangeEvent,
  type ClipboardEvent,
  type CSSProperties,
  type KeyboardEvent,
  useMemo,
  useState,
} from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Download,
  FileUp,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const minRows = 40;
const minCols = 16;
const defaultColWidth = 128;

type CellType = "text" | "number" | "formula";
type HorizontalAlign = "left" | "center" | "right";
type NumberFormat = "general" | "currency" | "percent";

type CellStyle = {
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: HorizontalAlign;
  fillColor?: string;
  fontSize?: number;
  numberFormat?: NumberFormat;
};

type Cell = {
  value: string;
  formula?: string;
  type?: CellType;
  style?: CellStyle;
};

type Sheet = {
  id: string;
  name: string;
  rowCount: number;
  colCount: number;
  cells: Record<string, Cell>;
  colWidths?: Record<number, number>;
  merges?: XLSX.Range[];
};

type Workbook = {
  type: "indian-office-exl";
  version: 2;
  activeSheetId: string;
  sheets: Sheet[];
};

type ActiveCell = {
  row: number;
  col: number;
};

type ParsedExl =
  | Workbook
  | {
      cells?: unknown[][];
    };

const fillColors = ["#ffffff", "#fef3c7", "#dcfce7", "#dbeafe", "#fce7f3"];

function makeSheet(name = "Sheet1", rowCount = minRows, colCount = minCols): Sheet {
  return {
    id: crypto.randomUUID(),
    name,
    rowCount,
    colCount,
    cells: {},
  };
}

function makeWorkbook(): Workbook {
  const sheet = makeSheet();

  return {
    type: "indian-office-exl",
    version: 2,
    activeSheetId: sheet.id,
    sheets: [sheet],
  };
}

function columnName(index: number) {
  let name = "";
  let current = index + 1;

  while (current > 0) {
    const remainder = (current - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    current = Math.floor((current - 1) / 26);
  }

  return name;
}

function cellAddress(row: number, col: number) {
  return `${columnName(col)}${row + 1}`;
}

function parseAddress(address: string): ActiveCell | null {
  const match = address.toUpperCase().match(/^([A-Z]+)(\d+)$/);
  if (!match) {
    return null;
  }

  const [, letters, rowText] = match;
  let col = 0;
  for (const letter of letters) {
    col = col * 26 + letter.charCodeAt(0) - 64;
  }

  return {
    row: Number(rowText) - 1,
    col: col - 1,
  };
}

function rangeAddresses(rangeText: string) {
  const [startText, endText] = rangeText.split(":");
  const start = parseAddress(startText);
  const end = parseAddress(endText);
  if (!start || !end) {
    return [];
  }

  const rowStart = Math.min(start.row, end.row);
  const rowEnd = Math.max(start.row, end.row);
  const colStart = Math.min(start.col, end.col);
  const colEnd = Math.max(start.col, end.col);
  const addresses: string[] = [];

  for (let row = rowStart; row <= rowEnd; row += 1) {
    for (let col = colStart; col <= colEnd; col += 1) {
      addresses.push(cellAddress(row, col));
    }
  }

  return addresses;
}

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

function getActiveSheet(workbook: Workbook) {
  return (
    workbook.sheets.find((sheet) => sheet.id === workbook.activeSheetId) ??
    workbook.sheets[0]
  );
}

function updateActiveSheet(workbook: Workbook, updater: (sheet: Sheet) => Sheet) {
  return {
    ...workbook,
    sheets: workbook.sheets.map((sheet) =>
      sheet.id === workbook.activeSheetId ? updater(sheet) : sheet,
    ),
  };
}

function coerceNumber(value: string) {
  const parsed = Number(value.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatValue(value: string, format?: NumberFormat) {
  if (!value || format === "general" || !format) {
    return value;
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    return value;
  }

  if (format === "currency") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(number);
  }

  if (format === "percent") {
    return `${(number * 100).toFixed(2)}%`;
  }

  return value;
}

function evaluateFormula(
  formula: string,
  sheet: Sheet,
  visited = new Set<string>(),
): string {
  const expression = formula.replace(/^=/, "").trim();

  function valueForAddress(address: string) {
    if (visited.has(address)) {
      return 0;
    }

    const cell = sheet.cells[address];
    if (!cell) {
      return 0;
    }

    if (cell.formula) {
      visited.add(address);
      return coerceNumber(evaluateFormula(cell.formula, sheet, visited));
    }

    return coerceNumber(cell.value);
  }

  function valuesForRange(rangeText: string) {
    return rangeAddresses(rangeText).map(valueForAddress);
  }

  const aggregateMatch = expression.match(
    /^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-Z]+\d+:[A-Z]+\d+)\)$/i,
  );
  if (aggregateMatch) {
    const [, fn, rangeText] = aggregateMatch;
    const values = valuesForRange(rangeText.toUpperCase());
    const nonEmpty = values.filter((value) => Number.isFinite(value));

    if (fn.toUpperCase() === "SUM") {
      return String(values.reduce((total, value) => total + value, 0));
    }
    if (fn.toUpperCase() === "AVERAGE") {
      return String(
        values.reduce((total, value) => total + value, 0) / (values.length || 1),
      );
    }
    if (fn.toUpperCase() === "MIN") {
      return String(Math.min(...values));
    }
    if (fn.toUpperCase() === "MAX") {
      return String(Math.max(...values));
    }
    return String(nonEmpty.length);
  }

  const arithmeticExpression = expression.replace(
    /\b[A-Z]+\d+\b/gi,
    (address) => String(valueForAddress(address.toUpperCase())),
  );

  if (!/^[\d+\-*/().\s]+$/.test(arithmeticExpression)) {
    return "#ERROR";
  }

  try {
    const result = Function(`"use strict"; return (${arithmeticExpression});`)();
    return Number.isFinite(result) ? String(result) : "#ERROR";
  } catch {
    return "#ERROR";
  }
}

function displayCell(cell: Cell | undefined, sheet: Sheet) {
  if (!cell) {
    return "";
  }

  const value = cell.formula ? evaluateFormula(cell.formula, sheet) : cell.value;
  return formatValue(value, cell.style?.numberFormat);
}

function classifyCellValue(input: string): Pick<Cell, "value" | "formula" | "type"> {
  if (input.startsWith("=")) {
    return { value: "", formula: input, type: "formula" };
  }

  return {
    value: input,
    formula: undefined,
    type: Number.isFinite(Number(input)) && input.trim() !== "" ? "number" : "text",
  };
}

function normalizeWorkbook(parsed: ParsedExl): Workbook {
  if (
    "type" in parsed &&
    parsed.type === "indian-office-exl" &&
    Array.isArray(parsed.sheets)
  ) {
    return {
      ...parsed,
      version: 2,
      activeSheetId: parsed.activeSheetId || parsed.sheets[0]?.id,
      sheets: parsed.sheets.map((sheet, index) => ({
        ...sheet,
        id: sheet.id || crypto.randomUUID(),
        name: sheet.name || `Sheet${index + 1}`,
        rowCount: Math.max(minRows, sheet.rowCount || minRows),
        colCount: Math.max(minCols, sheet.colCount || minCols),
        cells: sheet.cells || {},
      })),
    };
  }

  if ("cells" in parsed) {
    return valuesToWorkbook(parsed.cells ?? [[]]);
  }

  return makeWorkbook();
}

function valuesToWorkbook(values: unknown[][], sheetName = "Sheet1") {
  const workbook = makeWorkbook();
  const sheet = workbook.sheets[0];
  const rowCount = Math.max(minRows, values.length);
  const colCount = Math.max(
    minCols,
    values.reduce((max, row) => Math.max(max, row.length), 0),
  );
  const cells: Record<string, Cell> = {};

  values.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (value == null || value === "") {
        return;
      }

      const text = String(value);
      cells[cellAddress(rowIndex, colIndex)] = {
        value: text,
        type: Number.isFinite(Number(text)) ? "number" : "text",
      };
    });
  });

  return {
    ...workbook,
    sheets: [{ ...sheet, name: sheetName, rowCount, colCount, cells }],
  };
}

function worksheetToSheet(name: string, worksheet: XLSX.WorkSheet): Sheet {
  const range = XLSX.utils.decode_range(worksheet["!ref"] ?? "A1:A1");
  const rowCount = Math.max(minRows, range.e.r + 1);
  const colCount = Math.max(minCols, range.e.c + 1);
  const cells: Record<string, Cell> = {};

  for (let row = range.s.r; row <= range.e.r; row += 1) {
    for (let col = range.s.c; col <= range.e.c; col += 1) {
      const address = cellAddress(row, col);
      const xlsxCell = worksheet[address] as XLSX.CellObject | undefined;
      if (!xlsxCell) {
        continue;
      }

      const value = xlsxCell.w ?? xlsxCell.v;
      cells[address] = {
        value: value == null ? "" : String(value),
        formula: xlsxCell.f ? `=${xlsxCell.f}` : undefined,
        type: xlsxCell.f
          ? "formula"
          : xlsxCell.t === "n"
            ? "number"
            : "text",
      };
    }
  }

  return {
    id: crypto.randomUUID(),
    name,
    rowCount,
    colCount,
    cells,
    colWidths: Object.fromEntries(
      (worksheet["!cols"] ?? []).map((col, index) => [
        index,
        Math.max(64, (col?.wpx ?? defaultColWidth) as number),
      ]),
    ),
    merges: worksheet["!merges"],
  };
}

function workbookToXlsx(workbook: Workbook) {
  const xlsxWorkbook = XLSX.utils.book_new();

  workbook.sheets.forEach((sheet) => {
    const worksheet: XLSX.WorkSheet = {};
    const range = {
      s: { r: 0, c: 0 },
      e: { r: Math.max(0, sheet.rowCount - 1), c: Math.max(0, sheet.colCount - 1) },
    };

    Object.entries(sheet.cells).forEach(([address, cell]) => {
      const display = cell.formula ? evaluateFormula(cell.formula, sheet) : cell.value;
      const numericValue = Number(display);
      worksheet[address] = {
        t: Number.isFinite(numericValue) && display.trim() !== "" ? "n" : "s",
        v:
          Number.isFinite(numericValue) && display.trim() !== ""
            ? numericValue
            : display,
        f: cell.formula?.replace(/^=/, ""),
      };
    });

    worksheet["!ref"] = XLSX.utils.encode_range(range);
    worksheet["!merges"] = sheet.merges;
    worksheet["!cols"] = Array.from({ length: sheet.colCount }, (_, index) => ({
      wpx: sheet.colWidths?.[index] ?? defaultColWidth,
    }));

    XLSX.utils.book_append_sheet(xlsxWorkbook, worksheet, sheet.name || "Sheet");
  });

  return xlsxWorkbook;
}

function parseDelimited(text: string) {
  const delimiter = text.includes("\t") ? "\t" : ",";
  return text.split(/\r?\n/).map((line) => line.split(delimiter));
}

function activeCellInputValue(cell: Cell | undefined) {
  return cell?.formula ?? cell?.value ?? "";
}

function cellStyleToCss(style?: CellStyle): CSSProperties {
  return {
    backgroundColor: style?.fillColor,
    fontWeight: style?.bold ? 700 : 400,
    fontStyle: style?.italic ? "italic" : "normal",
    textDecoration: style?.underline ? "underline" : "none",
    textAlign: style?.align ?? "left",
    fontSize: style?.fontSize ? `${style.fontSize}px` : undefined,
  };
}

export function ExcelWorkspace() {
  const [workbook, setWorkbook] = useState<Workbook>(() => makeWorkbook());
  const [activeCell, setActiveCell] = useState<ActiveCell>({ row: 0, col: 0 });
  const [formulaInput, setFormulaInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(
    "Ready. Supports .exl, .xlsx, .xls and .csv import.",
  );

  const sheet = getActiveSheet(workbook);
  const activeAddress = cellAddress(activeCell.row, activeCell.col);
  const activeCellData = sheet.cells[activeAddress];
  const columns = useMemo(
    () => Array.from({ length: sheet.colCount }, (_, index) => index),
    [sheet.colCount],
  );
  const rows = useMemo(
    () => Array.from({ length: sheet.rowCount }, (_, index) => index),
    [sheet.rowCount],
  );

  function selectCell(row: number, col: number) {
    const next = {
      row: Math.max(0, Math.min(row, sheet.rowCount - 1)),
      col: Math.max(0, Math.min(col, sheet.colCount - 1)),
    };
    setActiveCell(next);
    setFormulaInput(activeCellInputValue(sheet.cells[cellAddress(next.row, next.col)]));
  }

  function updateCell(row: number, col: number, input: string) {
    const address = cellAddress(row, col);
    setFormulaInput(input);
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => {
        const previous = currentSheet.cells[address];
        const next = {
          ...classifyCellValue(input),
          style: previous?.style,
        };
        const cells = { ...currentSheet.cells };

        if (!input) {
          delete cells[address];
        } else {
          cells[address] = next;
        }

        return { ...currentSheet, cells };
      }),
    );
  }

  function updateActiveCell(input: string) {
    updateCell(activeCell.row, activeCell.col, input);
  }

  function patchActiveStyle(style: Partial<CellStyle>) {
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => {
        const previous = currentSheet.cells[activeAddress] ?? { value: "", type: "text" };
        return {
          ...currentSheet,
          cells: {
            ...currentSheet.cells,
            [activeAddress]: {
              ...previous,
              style: { ...previous.style, ...style },
            },
          },
        };
      }),
    );
  }

  function handleCellKeyDown(event: KeyboardEvent<HTMLInputElement>, row: number, col: number) {
    if (event.ctrlKey || event.metaKey) {
      return;
    }

    const moves: Record<string, [number, number]> = {
      Enter: [1, 0],
      Tab: [0, event.shiftKey ? -1 : 1],
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const move = moves[event.key];
    if (!move) {
      return;
    }

    event.preventDefault();
    selectCell(row + move[0], col + move[1]);
  }

  function pasteGrid(event: ClipboardEvent<HTMLInputElement>, row: number, col: number) {
    const text = event.clipboardData.getData("text");
    if (!text.includes("\t") && !text.includes("\n")) {
      return;
    }

    event.preventDefault();
    const values = parseDelimited(text);
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => {
        const cells = { ...currentSheet.cells };
        values.forEach((rowValues, rowOffset) => {
          rowValues.forEach((value, colOffset) => {
            const address = cellAddress(row + rowOffset, col + colOffset);
            if (value) {
              cells[address] = {
                ...classifyCellValue(value),
                style: cells[address]?.style,
              };
            }
          });
        });

        return {
          ...currentSheet,
          rowCount: Math.max(currentSheet.rowCount, row + values.length, minRows),
          colCount: Math.max(
            currentSheet.colCount,
            col + Math.max(...values.map((valueRow) => valueRow.length)),
            minCols,
          ),
          cells,
        };
      }),
    );
  }

  async function copyActiveCell() {
    const value = activeCellInputValue(activeCellData);
    await navigator.clipboard.writeText(value);
    setStatus(`Copied ${activeAddress}`);
  }

  function insertRow() {
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => ({
        ...currentSheet,
        rowCount: currentSheet.rowCount + 1,
      })),
    );
  }

  function deleteRow() {
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => {
        if (currentSheet.rowCount <= 1) {
          return currentSheet;
        }

        const cells: Record<string, Cell> = {};
        Object.entries(currentSheet.cells).forEach(([address, cell]) => {
          const parsed = parseAddress(address);
          if (!parsed || parsed.row === activeCell.row) {
            return;
          }
          const nextRow = parsed.row > activeCell.row ? parsed.row - 1 : parsed.row;
          cells[cellAddress(nextRow, parsed.col)] = cell;
        });

        return { ...currentSheet, rowCount: currentSheet.rowCount - 1, cells };
      }),
    );
    selectCell(Math.max(0, activeCell.row - 1), activeCell.col);
  }

  function insertColumn() {
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => ({
        ...currentSheet,
        colCount: currentSheet.colCount + 1,
      })),
    );
  }

  function deleteColumn() {
    setWorkbook((current) =>
      updateActiveSheet(current, (currentSheet) => {
        if (currentSheet.colCount <= 1) {
          return currentSheet;
        }

        const cells: Record<string, Cell> = {};
        Object.entries(currentSheet.cells).forEach(([address, cell]) => {
          const parsed = parseAddress(address);
          if (!parsed || parsed.col === activeCell.col) {
            return;
          }
          const nextCol = parsed.col > activeCell.col ? parsed.col - 1 : parsed.col;
          cells[cellAddress(parsed.row, nextCol)] = cell;
        });

        return { ...currentSheet, colCount: currentSheet.colCount - 1, cells };
      }),
    );
    selectCell(activeCell.row, Math.max(0, activeCell.col - 1));
  }

  function addSheet() {
    setWorkbook((current) => {
      const sheet = makeSheet(`Sheet${current.sheets.length + 1}`);
      return {
        ...current,
        activeSheetId: sheet.id,
        sheets: [...current.sheets, sheet],
      };
    });
    setActiveCell({ row: 0, col: 0 });
    setFormulaInput("");
  }

  function renameSheet() {
    const name = window.prompt("Sheet name", sheet.name)?.trim();
    if (!name) {
      return;
    }

    setWorkbook((current) => ({
      ...current,
      sheets: current.sheets.map((currentSheet) =>
        currentSheet.id === current.activeSheetId
          ? { ...currentSheet, name }
          : currentSheet,
      ),
    }));
  }

  function deleteSheet() {
    setWorkbook((current) => {
      if (current.sheets.length === 1) {
        return current;
      }

      const nextSheets = current.sheets.filter(
        (currentSheet) => currentSheet.id !== current.activeSheetId,
      );
      return {
        ...current,
        activeSheetId: nextSheets[0].id,
        sheets: nextSheets,
      };
    });
    setActiveCell({ row: 0, col: 0 });
    setFormulaInput("");
  }

  function setActiveSheet(sheetId: string) {
    const nextSheet = workbook.sheets.find((currentSheet) => currentSheet.id === sheetId);
    if (!nextSheet) {
      return;
    }

    setWorkbook((current) => ({ ...current, activeSheetId: sheetId }));
    setActiveCell({ row: 0, col: 0 });
    setFormulaInput(activeCellInputValue(nextSheet.cells.A1));
  }

  async function importSheet(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase();

    try {
      if (extension === "xlsx" || extension === "xls") {
        const imported = XLSX.read(await file.arrayBuffer(), {
          type: "array",
          cellFormula: true,
          cellStyles: true,
        });
        const sheets = imported.SheetNames.map((name) =>
          worksheetToSheet(name, imported.Sheets[name]),
        );
        const nextWorkbook: Workbook = {
          type: "indian-office-exl",
          version: 2,
          activeSheetId: sheets[0].id,
          sheets,
        };
        setWorkbook(nextWorkbook);
        setActiveCell({ row: 0, col: 0 });
        setFormulaInput(activeCellInputValue(sheets[0].cells.A1));
        setStatus(`Imported ${file.name} with ${sheets.length} sheet(s).`);
      } else if (extension === "exl") {
        const parsed = JSON.parse(await file.text()) as ParsedExl;
        const nextWorkbook = normalizeWorkbook(parsed);
        setWorkbook(nextWorkbook);
        setActiveCell({ row: 0, col: 0 });
        setFormulaInput(activeCellInputValue(getActiveSheet(nextWorkbook).cells.A1));
        setStatus(`Imported ${file.name}`);
      } else if (extension === "csv") {
        const nextWorkbook = valuesToWorkbook(parseDelimited(await file.text()), "CSV");
        setWorkbook(nextWorkbook);
        setActiveCell({ row: 0, col: 0 });
        setFormulaInput("");
        setStatus(`Imported ${file.name}`);
      } else {
        setStatus("Unsupported file. Use .xlsx, .xls, .exl or .csv.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Could not import this spreadsheet.");
    } finally {
      event.target.value = "";
    }
  }

  function exportExl() {
    const payload = JSON.stringify(workbook, null, 2);
    downloadBlob(
      new Blob([payload], { type: "application/json" }),
      "spreadsheet.exl",
    );
    setStatus("Exported spreadsheet.exl with all app state.");
  }

  function exportXlsx() {
    const array = XLSX.write(workbookToXlsx(workbook), {
      bookType: "xlsx",
      type: "array",
    });
    downloadBlob(
      new Blob([array], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
      "spreadsheet.xlsx",
    );
    setStatus("Exported spreadsheet.xlsx");
  }

  const searchLower = search.trim().toLowerCase();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#faf6f0] text-[#2e3230]">
      <header className="border-b border-[#c4c8bc]/60 bg-[#faf6f0]/90 px-4 py-3 shadow-sm backdrop-blur md:px-6">
        <h1 className="font-serif text-lg font-semibold tracking-tight text-[#4a7c59]">
          AuraSheet Excel
        </h1>
        <p className="text-sm text-muted-foreground">
          Workbook model, formulas, multiple sheets, keyboard navigation, and
          .xlsx/.xls/.exl compatibility.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2 border-b border-[#c4c8bc]/60 bg-[#f5f1ea] px-4 py-2 md:px-6">
        <label className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-[#c4c8bc] bg-[#faf6f0] px-2.5 text-[0.8rem] font-medium text-[#4a4e4a] hover:bg-[#eae6de]">
          <FileUp className="size-3.5" />
          Import
          <input
            type="file"
            accept=".xlsx,.xls,.exl,.csv"
            className="sr-only"
            onChange={importSheet}
          />
        </label>
        <Button type="button" variant="outline" size="sm" onClick={exportExl}>
          <Download className="size-3.5" />
          .exl
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={exportXlsx}>
          <Download className="size-3.5" />
          .xlsx
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={copyActiveCell}>
          Copy cell
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={insertRow}>
          + Row
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={deleteRow}>
          <Trash2 className="size-3.5" />
          Row
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={insertColumn}>
          + Col
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={deleteColumn}>
          <Trash2 className="size-3.5" />
          Col
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-[#c4c8bc]/60 bg-[#f0ece4] px-4 py-2 md:px-6">
        <span className="w-14 rounded-md border border-[#c4c8bc] bg-[#eae6de] px-2 py-1 text-center text-xs font-medium text-[#4a7c59]">
          {activeAddress}
        </span>
        <input
          value={formulaInput}
          onChange={(event) => updateActiveCell(event.target.value)}
          className="h-8 min-w-64 flex-1 rounded-md border border-[#c4c8bc] bg-[#faf6f0] px-3 text-sm outline-none focus:ring-2 focus:ring-[#8ecf9e]/40"
          placeholder="Formula bar: =SUM(A1:A10)"
        />
        <Button
          type="button"
          variant={activeCellData?.style?.bold ? "default" : "outline"}
          size="sm"
          onClick={() => patchActiveStyle({ bold: !activeCellData?.style?.bold })}
        >
          B
        </Button>
        <Button
          type="button"
          variant={activeCellData?.style?.italic ? "default" : "outline"}
          size="sm"
          onClick={() => patchActiveStyle({ italic: !activeCellData?.style?.italic })}
        >
          I
        </Button>
        <Button
          type="button"
          variant={activeCellData?.style?.underline ? "default" : "outline"}
          size="sm"
          onClick={() =>
            patchActiveStyle({ underline: !activeCellData?.style?.underline })
          }
        >
          U
        </Button>
        {(["left", "center", "right"] as const).map((align) => {
          const Icon =
            align === "left"
              ? AlignLeft
              : align === "center"
                ? AlignCenter
                : AlignRight;
          return (
            <Button
              key={align}
              type="button"
              variant={activeCellData?.style?.align === align ? "default" : "outline"}
              size="icon-sm"
              onClick={() => patchActiveStyle({ align })}
              aria-label={`Align ${align}`}
            >
              <Icon className="size-3.5" />
            </Button>
          );
        })}
        <select
          value={activeCellData?.style?.numberFormat ?? "general"}
          onChange={(event) =>
            patchActiveStyle({ numberFormat: event.target.value as NumberFormat })
          }
          className="h-8 rounded-md border border-[#c4c8bc] bg-[#faf6f0] px-2 text-sm outline-none"
        >
          <option value="general">General</option>
          <option value="currency">Currency</option>
          <option value="percent">Percent</option>
        </select>
        <select
          value={activeCellData?.style?.fontSize ?? 14}
          onChange={(event) => patchActiveStyle({ fontSize: Number(event.target.value) })}
          className="h-8 rounded-md border border-[#c4c8bc] bg-[#faf6f0] px-2 text-sm outline-none"
        >
          {[12, 14, 16, 18, 24].map((size) => (
            <option key={size} value={size}>
              {size}px
            </option>
          ))}
        </select>
        <div className="flex items-center gap-1">
          {fillColors.map((color) => (
            <button
              key={color}
              type="button"
              className="size-6 rounded-md border border-[#c4c8bc]"
              style={{ backgroundColor: color }}
              onClick={() => patchActiveStyle({ fillColor: color })}
              aria-label={`Fill ${color}`}
            />
          ))}
        </div>
        <label className="ml-auto flex h-8 items-center gap-2 rounded-md border border-[#c4c8bc] bg-[#faf6f0] px-2 text-sm">
          <Search className="size-3.5 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-32 bg-transparent outline-none"
            placeholder="Search"
          />
        </label>
      </div>

      <main className="min-h-0 flex-1 overflow-auto bg-[#faf6f0] p-4">
        <div className="inline-block min-w-full overflow-hidden rounded-xl border border-[#c4c8bc] bg-white shadow-sm">
          <table className="border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 top-0 z-20 h-9 w-12 border-b border-r border-[#c4c8bc] bg-[#f0ece4] text-xs text-[#4a4e4a]" />
                {columns.map((col) => (
                  <th
                    key={col}
                    className="sticky top-0 z-10 h-9 border-b border-r border-[#c4c8bc] bg-[#f0ece4] px-2 text-xs font-medium text-[#4a4e4a]"
                    style={{ minWidth: sheet.colWidths?.[col] ?? defaultColWidth }}
                  >
                    {columnName(col)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row}>
                  <th className="sticky left-0 z-10 h-9 border-b border-r border-[#c4c8bc] bg-[#f5f1ea] px-2 text-xs font-medium text-[#4a4e4a]">
                    {row + 1}
                  </th>
                  {columns.map((col) => {
                    const address = cellAddress(row, col);
                    const cell = sheet.cells[address];
                    const selected = activeCell.row === row && activeCell.col === col;
                    const visibleValue =
                      selected || cell?.formula ? activeCellInputValue(cell) : displayCell(cell, sheet);
                    const computed = displayCell(cell, sheet);
                    const matched =
                      searchLower &&
                      (visibleValue.toLowerCase().includes(searchLower) ||
                        computed.toLowerCase().includes(searchLower));

                    return (
                      <td
                        key={col}
                        className={cn(
                          "border-b border-r border-[#c4c8bc]/80",
                          selected && "outline-2 outline-[#4a7c59] -outline-offset-2",
                          matched && "bg-yellow-100 dark:bg-yellow-950",
                        )}
                        style={{ minWidth: sheet.colWidths?.[col] ?? defaultColWidth }}
                      >
                        <input
                          value={visibleValue}
                          onFocus={() => selectCell(row, col)}
                          onChange={(event) => updateCell(row, col, event.target.value)}
                          onKeyDown={(event) => handleCellKeyDown(event, row, col)}
                          onPaste={(event) => pasteGrid(event, row, col)}
                          className="h-9 w-full bg-transparent px-2 outline-none focus:bg-[#c8e8d0]/45"
                          style={cellStyleToCss(cell?.style)}
                          aria-label={`Cell ${address}`}
                          title={cell?.formula ? `${cell.formula} = ${computed}` : computed}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <footer className="flex flex-wrap items-center gap-2 border-t border-[#c4c8bc]/60 bg-[#f5f1ea] px-4 py-2 md:px-6">
        {workbook.sheets.map((currentSheet) => (
          <button
            key={currentSheet.id}
            type="button"
            className={cn(
              "rounded-md border px-3 py-1 text-sm",
              currentSheet.id === workbook.activeSheetId
                ? "border-primary bg-primary text-primary-foreground"
                : "border-[#c4c8bc] bg-[#faf6f0] hover:bg-[#eae6de]",
            )}
            onClick={() => setActiveSheet(currentSheet.id)}
          >
            {currentSheet.name}
          </button>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={addSheet}>
          <Plus className="size-3.5" />
          Sheet
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={renameSheet}>
          Rename
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={deleteSheet}>
          Delete
        </Button>
        <p className="ml-auto text-xs text-muted-foreground">{status}</p>
      </footer>
    </div>
  );
}

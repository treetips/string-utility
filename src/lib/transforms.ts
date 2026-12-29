import { format as formatSqlQuery } from "sql-formatter";

export function removeEmptyLine(source: string): string {
	if (!source) return source;
	return source.replace(/^\s*[\r\n]/gm, "");
}

export function trimAllLines(value: string): string {
	if (!value) return value;
	return value
		.split("\n")
		.map((v) => v.trim())
		.join("\n");
}

export function csvToTsv(source: string): string {
	if (!source) return source;
	return source.replace(/,/g, "\t");
}

export function tsvToCsv(source: string): string {
	if (!source) return source;
	return source.replace(/\t/g, ",");
}

export function padding(
	value: string,
	direction: "start" | "end",
	digit: number,
	character: string,
	ignoreEmptyLine: boolean,
): string {
	if (!value) return value;
	const fill = character || " ";
	return value
		.split("\n")
		.map((line) => {
			if (ignoreEmptyLine && line.trim() === "") return line;
			return direction === "start"
				? line.padStart(digit, fill)
				: line.padEnd(digit, fill);
		})
		.join("\n");
}

export function surroundCharacters(
	prefix: string,
	serialDigits: number,
	value: string,
	suffix: string,
	ignoreEmptyLine: boolean,
): string {
	return value
		.split("\n")
		.filter((line) => (ignoreEmptyLine ? line.trim() !== "" : true))
		.map((line, index) => {
			const serial = serialDigits
				? ` ${String(index + 1).padStart(serialDigits, "0")} `
				: "";
			return `${prefix}${serial}${line}${suffix}`;
		})
		.join("\n");
}

function splitWords(str: string): Array<string> {
	return str
		.trim()
		.replace(/([a-z0-9])([A-Z])/g, "$1 $2")
		.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
		.split(/[^A-Za-z0-9\u3040-\u30ff\u4e00-\u9fff]+/)
		.filter(Boolean)
		.map((w) => w.toLowerCase());
}

function capitalize(word: string): string {
	return word ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

export type AnyCaseResult = {
	snake: string;
	camel: string;
	pascal: string;
	kebab: string;
	header: string;
	constant: string;
};

export function interconvertAnyCase(str: string): AnyCaseResult {
	const perLine = (fn: (words: Array<string>) => string) =>
		str
			.split("\n")
			.map((line) => fn(splitWords(line)))
			.join("\n");
	return {
		snake: perLine((w) => w.join("_")),
		camel: perLine((w) =>
			w.map((word, i) => (i === 0 ? word : capitalize(word))).join(""),
		),
		pascal: perLine((w) => w.map(capitalize).join("")),
		kebab: perLine((w) => w.join("-")),
		header: perLine((w) => w.map(capitalize).join("-")),
		constant: perLine((w) => w.join("_").toUpperCase()),
	};
}

export function convertPackageJson(
	value: string,
	format: "csv" | "tsv",
	removeCaret: boolean,
): string {
	if (!value) return value;
	try {
		const json = JSON.parse(value.trim()) as Record<string, unknown>;
		const sep = format === "csv" ? "," : "\t";
		const section = (obj: unknown): string => {
			if (!obj || typeof obj !== "object") return "";
			return Object.entries(obj as Record<string, unknown>)
				.map(([name, version]) => {
					const v = String(version);
					return [name, removeCaret ? v.replace(/[\^~]/g, "") : v].join(sep);
				})
				.join("\n");
		};
		return [section(json.dependencies), section(json.devDependencies)]
			.filter(Boolean)
			.join("\n\n")
			.trim();
	} catch {
		return value;
	}
}

export function formatJson(value: string): string {
	try {
		return JSON.stringify(JSON.parse(value), null, 2);
	} catch {
		return value.trim();
	}
}

export function minifyJson(value: string): string {
	try {
		return JSON.stringify(JSON.parse(value));
	} catch {
		return minifyWhitespace(value, { comments: false });
	}
}

export function formatSql(value: string): string {
	if (!value.trim()) return value;
	try {
		return formatSqlQuery(value, { language: "sql" }).trim();
	} catch {
		return value.trim();
	}
}

const VOID_TAGS = new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr",
]);

function indentMarkup(value: string, html: boolean): string {
	const tokens = value.match(
		/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<[^>]+>|[^<]+/g,
	);
	if (!tokens) return value.trim();
	const lines: Array<string> = [];
	let depth = 0;
	for (const token of tokens) {
		if (token.startsWith("<")) {
			const nameMatch = token.match(/^<\s*(\/?)\s*([A-Za-z][\w:-]*)/);
			const tag = nameMatch?.[2]?.toLowerCase();
			const isClosing = nameMatch?.[1] === "/";
			const isSelfClosing =
				token.endsWith("/>") || !tag || (html && VOID_TAGS.has(tag));
			if (isClosing && depth > 0) depth -= 1;
			lines.push(`${"  ".repeat(depth)}${token.trim()}`);
			if (!isClosing && !isSelfClosing) depth += 1;
		} else {
			const text = token.trim();
			if (text) lines.push(`${"  ".repeat(depth)}${text}`);
		}
	}
	return lines.join("\n");
}

export function formatXml(value: string): string {
	return indentMarkup(value, false);
}

export function formatHtml(value: string): string {
	return indentMarkup(value, true);
}

export function formatCss(value: string): string {
	let out = "";
	let indent = 0;
	let quote: string | null = null;
	let i = 0;
	const pushLine = (text: string) => {
		const t = text.trim();
		if (t) out += `${"  ".repeat(indent)}${t}\n`;
	};
	let buf = "";
	while (i < value.length) {
		const ch = value[i] as string;
		if (quote) {
			buf += ch;
			if (ch === "\\") {
				buf += value[i + 1] ?? "";
				i += 1;
			} else if (ch === quote) {
				quote = null;
			}
			i += 1;
			continue;
		}
		if (ch === '"' || ch === "'") {
			quote = ch;
			buf += ch;
		} else if (ch === "/" && value[i + 1] === "*") {
			const end = value.indexOf("*/", i + 2);
			i = end === -1 ? value.length : end + 1;
			buf += " ";
		} else if (ch === "{") {
			pushLine(buf);
			buf = "";
			indent += 1;
			const t = out.trimEnd();
			out = `${t} {\n`;
		} else if (ch === "}") {
			if (buf.trim() && !buf.trimEnd().endsWith(";")) buf += ";";
			pushLine(buf);
			buf = "";
			indent = Math.max(0, indent - 1);
			out = `${out.trimEnd()}\n${"  ".repeat(indent)}}\n`;
		} else if (ch === ";") {
			buf += ch;
			pushLine(buf);
			buf = "";
		} else {
			buf += ch;
		}
		i += 1;
	}
	pushLine(buf);
	return out.trim();
}

function minifyWhitespace(value: string, opts: { comments: boolean }): string {
	let out = "";
	let quote: string | null = null;
	let pendingSpace = false;
	let i = 0;
	while (i < value.length) {
		const ch = value[i] as string;
		if (quote) {
			out += ch;
			if (ch === "\\") {
				out += value[i + 1] ?? "";
				i += 1;
			} else if (ch === quote) {
				quote = null;
			}
			i += 1;
			continue;
		}
		if (opts.comments && ch === "/" && value[i + 1] === "*") {
			const end = value.indexOf("*/", i + 2);
			i = end === -1 ? value.length : end + 2;
			pendingSpace = true;
			continue;
		}
		if (opts.comments && ch === "/" && value[i + 1] === "/") {
			const end = value.indexOf("\n", i + 2);
			i = end === -1 ? value.length : end;
			pendingSpace = true;
			continue;
		}
		if (/\s/.test(ch)) {
			pendingSpace = true;
			i += 1;
			continue;
		}
		if (pendingSpace && out) out += " ";
		pendingSpace = false;
		if (ch === '"' || ch === "'" || ch === "`") quote = ch;
		out += ch;
		i += 1;
	}
	return out.trim();
}

export function minifyCss(value: string): string {
	return minifyWhitespace(value, { comments: true })
		.replace(/\s*([{}:;,>])\s*/g, "$1")
		.replace(/;}/g, "}");
}

export function minifySql(value: string): string {
	return minifyWhitespace(value, { comments: true });
}

export function minifyXml(value: string): string {
	return value
		.replace(/<!--[\s\S]*?-->/g, "")
		.replace(/>\s+</g, "><")
		.replace(/\s+/g, " ")
		.trim();
}

export type CountCategory = {
	label: string;
	pattern: RegExp | null;
};

export const COUNT_CATEGORIES: Array<CountCategory> = [
	{ label: "総文字数", pattern: null },
	{ label: "改行", pattern: null },
	{ label: "半角数値", pattern: /[0-9]+/g },
	{ label: "全角数値", pattern: /[０-９]+/g },
	{ label: "半角小文字英語", pattern: /[a-z]+/g },
	{ label: "半角大文字英語", pattern: /[A-Z]+/g },
	{ label: "全角小文字英語", pattern: /[ａ-ｚ]+/g },
	{ label: "全角大文字英語", pattern: /[Ａ-Ｚ]+/g },
	{ label: "ひらがな", pattern: /[\u3041-\u3096]+/g },
	{ label: "全角カタカナ", pattern: /[\u30a1-\u30f6]+/g },
	{ label: "半角カタカナ", pattern: /[ｦ-ﾝ]+/g },
	{ label: "CJK漢字", pattern: /[\u4e00-\u9fff]+/g },
	{ label: "半角スペース", pattern: /[ ]+/g },
	{ label: "全角スペース", pattern: /[　]+/g },
	{ label: "タブ", pattern: /[\t]+/g },
	{ label: "半角記号", pattern: /[!"#$%&'()=~|`{+*}<>?_\-^\\@[;:\],./]+/g },
	{
		label: "全角記号",
		pattern:
			/[！”＃＄％＆’（）＝～｜‘｛＋＊｝＜＞？＿－＾￥＠「；：」、。・]+/g,
	},
];

export type CountRow = { label: string; count: number; matches: string };

export function countCharacters(value: string): Array<CountRow> {
	return COUNT_CATEGORIES.map(({ label, pattern }) => {
		if (label === "総文字数")
			return { label, count: value.length, matches: "" };
		if (label === "改行") {
			return { label, count: value.split("\n").length - 1, matches: "" };
		}
		const found = pattern ? (value.match(pattern) ?? []) : [];
		return {
			label,
			count: found.reduce((sum, m) => sum + m.length, 0),
			matches: found.join(""),
		};
	});
}

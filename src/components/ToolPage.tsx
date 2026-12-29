import { ArrowDown } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@cloudflare/kumo/components/button";
import { Tabs } from "@cloudflare/kumo/components/tabs";
import type { Tool } from "@/lib/tools";
import {
	convertPackageJson,
	countCharacters,
	csvToTsv,
	formatCss,
	formatHtml,
	formatJson,
	formatSql,
	formatXml,
	interconvertAnyCase,
	minifyCss,
	minifyJson,
	minifySql,
	minifyXml,
	padding,
	removeEmptyLine,
	surroundCharacters,
	trimAllLines,
	tsvToCsv,
} from "@/lib/transforms";

const focusClass =
	"focus-visible:outline-2 focus-visible:outline-sky-600 focus-visible:outline-offset-2 dark:focus-visible:outline-sky-400";

const textareaClass = `min-h-40 w-full resize-y rounded-2xl border border-kumo-line bg-kumo-control p-4 font-mono text-sm text-kumo-default focus:border-sky-500 ${focusClass}`;

const inputClass = `w-full rounded-xl border border-kumo-line bg-kumo-control px-3 py-2 text-sm text-kumo-default focus:border-sky-500 ${focusClass}`;

function CopyButton({ text, label }: { text: string; label: string }) {
	const [status, setStatus] = useState<"" | "done" | "failed">("");
	const announce = (next: "done" | "failed") => {
		setStatus(next);
		setTimeout(() => setStatus(""), 2000);
	};
	return (
		<>
			<Button
				type="button"
				variant="primary"
				disabled={!text}
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(text);
						announce("done");
					} catch {
						announce("failed");
					}
				}}
			>
				{status === "done"
					? "コピーしました"
					: status === "failed"
						? "コピーに失敗しました"
						: label}
			</Button>
			<output className="sr-only">
				{status === "done"
					? "クリップボードにコピーしました"
					: status === "failed"
						? "クリップボードへのコピーに失敗しました"
						: ""}
			</output>
		</>
	);
}

export function ToolPage({ tool }: { tool: Tool }) {
	const [source, setSource] = useState("");
	const [mode, setMode] = useState("csv");
	const [prefix, setPrefix] = useState("");
	const [suffix, setSuffix] = useState("");
	const [serial, setSerial] = useState("");
	const [padChar, setPadChar] = useState("");
	const [padDigit, setPadDigit] = useState("");
	const [padDirection, setPadDirection] = useState<"start" | "end">("start");
	const [ignoreEmpty, setIgnoreEmpty] = useState(true);
	const [removeCaret, setRemoveCaret] = useState(false);

	const result = useMemo(() => {
		if (!source) return "";
		switch (tool.id) {
			case "remove-empty-line":
				return removeEmptyLine(source);
			case "trim-all-lines":
				return trimAllLines(source);
			case "interconvert-csv-and-tsv":
				return mode === "csv" ? csvToTsv(source) : tsvToCsv(source);
			case "interconvert-uppercase-and-lowercase":
				return mode === "toLower" ? source.toLowerCase() : source.toUpperCase();
			case "format-sql":
				return formatSql(source);
			case "format-json":
				return formatJson(source);
			case "format-xml":
				return formatXml(source);
			case "format-css":
				return formatCss(source);
			case "format-html":
				return formatHtml(source);
			case "minify-sql":
				return minifySql(source);
			case "minify-json":
				return minifyJson(source);
			case "minify-xml":
				return minifyXml(source);
			case "minify-css":
				return minifyCss(source);
			case "surround-characters":
				return surroundCharacters(
					prefix,
					Number.parseInt(serial, 10) || 0,
					source,
					suffix,
					ignoreEmpty,
				);
			case "padding":
				return padding(
					source,
					padDirection,
					Number.parseInt(padDigit, 10) || 0,
					padChar,
					ignoreEmpty,
				);
			case "convert-package-json-to-csv-or-tsv":
				return convertPackageJson(
					source,
					mode === "tsv" ? "tsv" : "csv",
					removeCaret,
				);
			default:
				return source;
		}
	}, [
		tool.id,
		source,
		mode,
		prefix,
		suffix,
		serial,
		padChar,
		padDigit,
		padDirection,
		ignoreEmpty,
		removeCaret,
	]);

	const anyCase = useMemo(
		() =>
			source
				? interconvertAnyCase(source)
				: {
						snake: "",
						camel: "",
						pascal: "",
						kebab: "",
						header: "",
						constant: "",
					},
		[source],
	);
	const counts = useMemo(() => countCharacters(source), [source]);

	const sourcePlaceholder =
		tool.id === "convert-package-json-to-csv-or-tsv"
			? "package.json全体をそのまま貼り付けて下さい"
			: "テキストを入力して下さい";

	return (
		<div className="mx-auto w-full max-w-3xl px-4 py-10">
			<h1 className="text-3xl font-semibold">{tool.title}</h1>
			<p className="mt-3 leading-relaxed text-kumo-subtle">
				{tool.description}
			</p>

			<div className="mt-8 flex flex-col gap-4">
				{tool.id === "interconvert-csv-and-tsv" && (
					<Tabs
						aria-label="変換方向"
						value={mode}
						onValueChange={setMode}
						tabs={[
							{ value: "csv", label: "CSV → TSV" },
							{ value: "tsv", label: "TSV → CSV" },
						]}
					/>
				)}
				{tool.id === "interconvert-uppercase-and-lowercase" && (
					<Tabs
						aria-label="変換方向"
						value={mode === "csv" ? "toUpper" : mode}
						onValueChange={setMode}
						tabs={[
							{ value: "toUpper", label: "小文字 → 大文字" },
							{ value: "toLower", label: "大文字 → 小文字" },
						]}
					/>
				)}
				{tool.id === "convert-package-json-to-csv-or-tsv" && (
					<>
						<Tabs
							aria-label="出力形式"
							value={mode}
							onValueChange={setMode}
							tabs={[
								{ value: "csv", label: "CSVに変換" },
								{ value: "tsv", label: "TSVに変換" },
							]}
						/>
						<label className="flex items-center gap-2 text-sm">
							<input
								type="checkbox"
								checked={removeCaret}
								onChange={(e) => setRemoveCaret(e.target.checked)}
							/>
							バージョンの^・~を付けない
						</label>
					</>
				)}
				{tool.id === "surround-characters" && (
					<>
						<label className="flex flex-col gap-1 text-sm">
							先頭(prefix)に挿入する文字
							<input
								className={inputClass}
								value={prefix}
								onChange={(e) => setPrefix(e.target.value)}
							/>
						</label>
						<label className="flex flex-col gap-1 text-sm">
							0埋め連番を挿入する桁数
							<input
								className={inputClass}
								value={serial}
								inputMode="numeric"
								onChange={(e) => setSerial(e.target.value)}
							/>
						</label>
						<label className="flex flex-col gap-1 text-sm">
							末尾(suffix)に挿入する文字
							<input
								className={inputClass}
								value={suffix}
								onChange={(e) => setSuffix(e.target.value)}
							/>
						</label>
						<label className="flex items-center gap-2 text-sm">
							<input
								type="checkbox"
								checked={ignoreEmpty}
								onChange={(e) => setIgnoreEmpty(e.target.checked)}
							/>
							空行は対象にしない
						</label>
					</>
				)}
				{tool.id === "padding" && (
					<>
						<Tabs
							aria-label="パディングの向き"
							value={padDirection}
							onValueChange={(v) =>
								setPadDirection(v === "end" ? "end" : "start")
							}
							tabs={[
								{ value: "start", label: "左側をパディング" },
								{ value: "end", label: "右側をパディング" },
							]}
						/>
						<label className="flex flex-col gap-1 text-sm">
							パディング文字（0埋めの場合は「0」）
							<input
								className={inputClass}
								value={padChar}
								maxLength={1}
								onChange={(e) => setPadChar(e.target.value)}
							/>
						</label>
						<label className="flex flex-col gap-1 text-sm">
							パディング桁数
							<input
								className={inputClass}
								value={padDigit}
								inputMode="numeric"
								maxLength={100}
								onChange={(e) => setPadDigit(e.target.value)}
							/>
						</label>
						<label className="flex items-center gap-2 text-sm">
							<input
								type="checkbox"
								checked={ignoreEmpty}
								onChange={(e) => setIgnoreEmpty(e.target.checked)}
							/>
							空行は対象にしない
						</label>
					</>
				)}

				<textarea
					aria-label="入力"
					className={textareaClass}
					placeholder={sourcePlaceholder}
					value={source}
					onChange={(e) => setSource(e.target.value)}
				/>

				{tool.id === "character-count" ? (
					<>
						{/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- 横スクロール領域へのキーボードアクセスのため */}
						<section
							tabIndex={0}
							aria-labelledby="character-count-caption"
							className="overflow-x-auto rounded-2xl border border-kumo-line bg-kumo-base"
						>
							{/* oxlint-enable jsx-a11y/no-noninteractive-tabindex */}
							<table className="w-full text-sm">
								<caption
									id="character-count-caption"
									className="caption-top px-4 py-2 text-left font-medium"
								>
									文字数カウント結果
								</caption>
								<thead>
									<tr className="border-b border-kumo-line text-left">
										<th scope="col" className="px-4 py-2">
											種別
										</th>
										<th scope="col" className="px-4 py-2">
											カウント数
										</th>
										<th scope="col" className="px-4 py-2">
											マッチした部分
										</th>
									</tr>
								</thead>
								<tbody>
									{counts.map((row) => (
										<tr
											key={row.label}
											className="border-b border-kumo-hairline last:border-0"
										>
											<td className="px-4 py-2">{row.label}</td>
											<td className="px-4 py-2 tabular-nums">
												{row.count.toLocaleString()}
											</td>
											<td className="max-w-xs truncate px-4 py-2 font-mono text-xs">
												{row.matches.length > 120
													? `${row.matches.slice(0, 120)}…`
													: row.matches}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</section>
						{/* oxlint-enable jsx-a11y/no-noninteractive-tabindex */}
					</>
				) : tool.id === "interconvert-any-case" ? (
					<div className="flex flex-col gap-4">
						{(
							[
								["スネークケース", anyCase.snake],
								["キャメルケース", anyCase.camel],
								["パスカルケース", anyCase.pascal],
								["ケバブケース", anyCase.kebab],
								["ヘッダーケース", anyCase.header],
								["コンスタントケース", anyCase.constant],
							] as const
						).map(([label, value]) => (
							<div key={label} className="flex flex-col gap-2">
								<span className="text-sm font-medium">{label}</span>
								<textarea
									aria-label={label}
									className={`${textareaClass} min-h-16`}
									readOnly
									placeholder="結果がリアルタイムに表示されます"
									value={value}
								/>
								<div>
									<CopyButton
										text={value}
										label="結果をクリップボードにコピー"
									/>
								</div>
							</div>
						))}
					</div>
				) : (
					<>
						<div className="flex justify-center" aria-hidden>
							<ArrowDown className="size-5" />
						</div>
						<textarea
							aria-label="結果"
							className={textareaClass}
							readOnly
							placeholder="結果がリアルタイムに表示されます"
							value={result}
						/>
						<div>
							<CopyButton text={result} label="結果をクリップボードにコピー" />
						</div>
					</>
				)}
			</div>
		</div>
	);
}

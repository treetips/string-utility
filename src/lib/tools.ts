export type ToolCategory = "文字列" | "変換" | "整形" | "Minify";

export type Tool = {
	id: string;
	category: ToolCategory;
	title: string;
	description: string;
};

export const SITE_URL = "https://www.string-utility.com";

export const TOOLS: Array<Tool> = [
	{
		id: "character-count",
		category: "文字列",
		title: "文字数カウント",
		description:
			"リアルタイムに入力された文章を解析し、それぞれ何文字なのかを調べることができます。",
	},
	{
		id: "remove-empty-line",
		category: "文字列",
		title: "空行削除",
		description: "文章中の空行をリアルタイムに削除できます。",
	},
	{
		id: "trim-all-lines",
		category: "文字列",
		title: "全行トリム",
		description: "全ての行の先頭と末尾の空白をリアルタイムに除去できます。",
	},
	{
		id: "surround-characters",
		category: "文字列",
		title: "文字列を囲む",
		description:
			"複数の行に対して、リアルタイムに文字を囲むことができます。連番の挿入や空行の無視も可能です。",
	},
	{
		id: "padding",
		category: "文字列",
		title: "パディング",
		description:
			"全ての行を左右どちらにも、任意の桁数・任意の文字でパディングできます。",
	},
	{
		id: "interconvert-csv-and-tsv",
		category: "変換",
		title: "CSV←→TSV相互変換",
		description: "CSVからTSVに、TSVからCSVに相互にリアルタイム変換できます。",
	},
	{
		id: "interconvert-uppercase-and-lowercase",
		category: "変換",
		title: "大文字←→小文字相互変換",
		description: "リアルタイムに大文字と小文字を相互に変換できます。",
	},
	{
		id: "interconvert-any-case",
		category: "変換",
		title: "複数ケース相互変換",
		description:
			"1度の入力でキャメルケース・スネークケース・パスカルケース・ケバブケース・ヘッダーケース・コンスタントケースに変換します。",
	},
	{
		id: "convert-package-json-to-csv-or-tsv",
		category: "変換",
		title: "package.jsonのdependenciesをcsv・tsvに変換",
		description:
			"package.jsonのdependencies・devDependenciesをcsvまたはtsvに変換できます。",
	},
	{
		id: "format-sql",
		category: "整形",
		title: "SQL整形",
		description: "SQLをリアルタイムに整形できます。",
	},
	{
		id: "format-json",
		category: "整形",
		title: "JSON整形",
		description: "JSONをリアルタイムに整形できます。",
	},
	{
		id: "format-xml",
		category: "整形",
		title: "XML整形",
		description: "XMLをリアルタイムに整形できます。",
	},
	{
		id: "format-css",
		category: "整形",
		title: "CSS整形",
		description: "CSSをリアルタイムに整形できます。",
	},
	{
		id: "format-html",
		category: "整形",
		title: "HTML整形",
		description: "HTMLをリアルタイムに整形できます。",
	},
	{
		id: "minify-sql",
		category: "Minify",
		title: "Minify SQL",
		description: "SQLをリアルタイムにMinifyできます。",
	},
	{
		id: "minify-json",
		category: "Minify",
		title: "Minify JSON",
		description: "JSONをリアルタイムにMinifyできます。",
	},
	{
		id: "minify-xml",
		category: "Minify",
		title: "Minify XML",
		description: "XMLをリアルタイムにMinifyできます。",
	},
	{
		id: "minify-css",
		category: "Minify",
		title: "Minify CSS",
		description: "CSSをリアルタイムにMinifyできます。",
	},
];

export function getTool(id: string): Tool | undefined {
	return TOOLS.find((t) => t.id === id);
}

export const TOOL_CATEGORIES: Array<ToolCategory> = [
	"文字列",
	"変換",
	"整形",
	"Minify",
];

export function pageHead(opts: {
	path: string;
	title: string;
	description: string;
	ogImage?: string;
}) {
	const url = `${SITE_URL}${opts.path}`;
	const ogImage = `${SITE_URL}${opts.ogImage ?? "/ogp/ogp-top.png"}`;
	return {
		meta: [
			{ title: `${opts.title} | String Utility` },
			{ name: "description", content: opts.description },
			{ property: "og:title", content: `${opts.title} | String Utility` },
			{ property: "og:description", content: opts.description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: ogImage },
			{ property: "og:type", content: "website" },
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [{ rel: "canonical", href: url }],
	};
}

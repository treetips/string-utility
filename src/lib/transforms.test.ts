import { describe, expect, it } from "vite-plus/test";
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
} from "./transforms";

describe("文字列系", () => {
	it("removeEmptyLine は空行を除く", () => {
		expect(removeEmptyLine("a\n\n\nb\n")).toBe("a\nb\n");
	});
	it("trimAllLines は全行をトリムする", () => {
		expect(trimAllLines("  a  \n\tb\t")).toBe("a\nb");
	});
	it("csvToTsv", () => {
		expect(csvToTsv("a,b,c")).toBe("a\tb\tc");
	});
	it("padding は左右と空行無視に対応する", () => {
		expect(padding("7\n12", "start", 3, "0", true)).toBe("007\n012");
		expect(padding("7\n12", "end", 3, "0", true)).toBe("700\n120");
		expect(padding("a\n\nb", "start", 2, "0", true)).toBe("0a\n\n0b");
	});
	it("surroundCharacters は連番と空行無視に対応する", () => {
		expect(surroundCharacters("<li>", 2, "a\n\nb", "</li>", true)).toBe(
			"<li> 01 a</li>\n<li> 02 b</li>",
		);
		expect(surroundCharacters("<li>", 0, "a\n\nb", "</li>", false)).toBe(
			"<li>a</li>\n<li></li>\n<li>b</li>",
		);
	});
});

describe("ケース変換", () => {
	it("各種ケースへ変換する", () => {
		const r = interconvertAnyCase("aaaBbb ccc_ddd");
		expect(r.snake).toBe("aaa_bbb_ccc_ddd");
		expect(r.camel).toBe("aaaBbbCccDdd");
		expect(r.pascal).toBe("AaaBbbCccDdd");
		expect(r.kebab).toBe("aaa-bbb-ccc-ddd");
		expect(r.header).toBe("Aaa-Bbb-Ccc-Ddd");
		expect(r.constant).toBe("AAA_BBB_CCC_DDD");
	});
});

describe("package.json変換", () => {
	it("dependenciesをcsv/tsvへ変換し ^ ~ を外せる", () => {
		const input = JSON.stringify({
			dependencies: { react: "^19.2.0" },
			devDependencies: { vite: "~8.0.0" },
		});
		expect(convertPackageJson(input, "csv", true)).toBe(
			"react,19.2.0\n\nvite,8.0.0",
		);
		expect(convertPackageJson(input, "tsv", false)).toBe(
			"react\t^19.2.0\n\nvite\t~8.0.0",
		);
	});
	it("壊れたJSONはそのまま返す", () => {
		expect(convertPackageJson("{oops", "csv", false)).toBe("{oops");
	});
});

describe("整形とMinify", () => {
	it("formatJson / minifyJson", () => {
		expect(formatJson('{"a":1}')).toBe('{\n  "a": 1\n}');
		expect(minifyJson('{ "a": 1 }')).toBe('{"a":1}');
	});
	it("formatSql はキーワードで行を分ける", () => {
		const out = formatSql("select * from t where id=1");
		expect(out.toLowerCase()).toContain("from");
		expect(out.split("\n").length).toBeGreaterThan(1);
	});
	it("formatCss はインデントする", () => {
		expect(formatCss("a{color:red;margin:0}")).toBe(
			"a {\n  color:red;\n  margin:0;\n}",
		);
	});
	it("formatXml / formatHtml はインデントする", () => {
		expect(formatXml("<a><b>x</b></a>")).toBe(
			"<a>\n  <b>\n    x\n  </b>\n</a>",
		);
		expect(formatHtml("<p>hi<br>bye</p>")).toContain("<br>");
	});
	it("minify系は1行化する", () => {
		expect(minifyCss("a { color : red ; }")).toBe("a{color:red}");
		expect(minifySql("select  *\nfrom t")).toBe("select * from t");
		expect(minifyXml("<a>\n  <b>x</b>\n</a>")).toBe("<a><b>x</b></a>");
	});
});

describe("文字数カウント", () => {
	it("種別ごとに数える", () => {
		const rows = countCharacters("abc123\nABCあア漢　 ");
		const byLabel = new Map(rows.map((r) => [r.label, r.count]));
		expect(byLabel.get("総文字数")).toBe(15);
		expect(byLabel.get("改行")).toBe(1);
		expect(byLabel.get("半角数値")).toBe(3);
		expect(byLabel.get("半角小文字英語")).toBe(3);
		expect(byLabel.get("半角大文字英語")).toBe(3);
		expect(byLabel.get("ひらがな")).toBe(1);
		expect(byLabel.get("全角カタカナ")).toBe(1);
		expect(byLabel.get("CJK漢字")).toBe(1);
		expect(byLabel.get("半角スペース")).toBe(1);
		expect(byLabel.get("全角スペース")).toBe(1);
	});
});

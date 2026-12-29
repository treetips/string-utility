import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/tools";

export const Route = createFileRoute("/link")({
	head: () =>
		pageHead({
			path: "/link",
			title: "treeの管理サイト",
			description:
				"当サイトの開発者が開発・運用している他のサイト・ブログの一覧を紹介しています。",
			ogImage: "/ogp/ogp-link.png",
		}),
	component: LinkPage,
});

const LINKS = [
	{
		url: "https://github.com/treetips",
		name: "GitHub",
		description: "macOSのデスクトップアプリケーション等を開發しています。",
	},
	{
		url: "https://www.tree-maps.com/",
		name: "tree-maps",
		description:
			"複数の緯度経度を高速に一括プロットしたり、一括でジオコーディング・逆ジオコーディングできる地図系WEB TOOLです。",
	},
	{
		url: "http://www.bunkei-programmer.net/",
		name: "文系プログラマによるTIPSブログ",
		description:
			"文系プログラマ脳の私が開発現場で学んだ事やプログラミングのTIPSをまとめています。",
	},
];

function LinkPage() {
	return (
		<div className="mx-auto w-full max-w-3xl px-4 py-10">
			<h1 className="text-3xl font-semibold">treeの管理サイト</h1>
			<ul className="mt-8 flex flex-col divide-y divide-kumo-line">
				{LINKS.map((link) => (
					<li key={link.url} className="py-4">
						<a
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							className="font-semibold underline-offset-4 hover:underline"
						>
							{link.name}
						</a>
						<p className="mt-1 text-sm leading-relaxed text-kumo-subtle">
							{link.description}
						</p>
					</li>
				))}
			</ul>
		</div>
	);
}

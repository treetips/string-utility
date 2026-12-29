import { createFileRoute, Link } from "@tanstack/react-router";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { pageHead, TOOL_CATEGORIES, TOOLS } from "@/lib/tools";

export const Route = createFileRoute("/")({
	head: () =>
		pageHead({
			path: "/",
			title: "リアルタイム文字列ユーティリティー",
			description:
				"リアルタイムな文字列処理ならString Utilityにお任せ！文字数カウント、空行削除、CSV←→TSV相互変換、大文字←→小文字相互変換、SQL整形、JSON整形、SQLのMinify、JSONのMinify等を用意があり、全てリアルタイムに処理され、変換ボタンのクリックの手間が存在しないサイトです！",
		}),
	component: Home,
});

function Home() {
	return (
		<div className="mx-auto w-full max-w-5xl px-4 py-12">
			<section className="text-center">
				<h1 className="text-4xl font-semibold">String Utility</h1>
				<p className="mt-4 leading-relaxed text-kumo-subtle">
					貼り付けるだけでリアルタイムに変換する、文字列ユーティリティー集です。
					変換ボタンのクリックは不要で、入力した文字列がサーバーに送信されることはありません。
				</p>
			</section>

			{TOOL_CATEGORIES.map((category) => (
				<section key={category} className="mt-12">
					<h2 className="text-xl font-semibold">{category}ツール</h2>
					<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{TOOLS.filter((t) => t.category === category).map((tool) => (
							<LayerCard key={tool.id} className="px-5 py-4">
								<Link
									to="/$toolId"
									params={{ toolId: tool.id }}
									className="block"
								>
									<h3 className="font-semibold">{tool.title}</h3>
									<p className="mt-1.5 text-sm text-kumo-subtle">
										{tool.description}
									</p>
								</Link>
							</LayerCard>
						))}
					</div>
				</section>
			))}
		</div>
	);
}

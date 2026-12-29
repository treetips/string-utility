import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/tools";

export const Route = createFileRoute("/about")({
	head: () =>
		pageHead({
			path: "/about",
			title: "このサイトについて",
			description: "当サイトがどんなサイトなのかの説明です。",
			ogImage: "/ogp/ogp-about.png",
		}),
	component: About,
});

function About() {
	return (
		<div className="mx-auto w-full max-w-3xl px-4 py-10">
			<h1 className="text-3xl font-semibold">このサイトについて</h1>
			<p className="mt-6 leading-relaxed">
				String
				Utilityは、文字数カウントや文字列変換など、人間の手作業では煩雑な作業を自動的に、しかも高速に行うことを目的としたサイトです。
			</p>
			<p className="mt-4 leading-relaxed">
				このサイトを作ったきっかけは、CSVをTSVに変換する作業を毎回手作業で行っていたことです。流石に面倒なので、サイトとして機能を提供しようと考え、このサイトを作りました。
			</p>

			<h2 className="mt-10 text-2xl font-semibold">開発者について</h2>
			<p className="mt-4 leading-relaxed">
				ITベンチャー企業に勤めつつ、帰宅後や休日にせっせとこのサイトを開発しています。
			</p>
		</div>
	);
}

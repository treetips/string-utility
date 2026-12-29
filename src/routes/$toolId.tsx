import { createFileRoute, notFound } from "@tanstack/react-router";
import { ToolPage } from "@/components/ToolPage";
import { getTool, pageHead } from "@/lib/tools";

export const Route = createFileRoute("/$toolId")({
	loader: ({ params }) => {
		const tool = getTool(params.toolId);
		if (!tool) throw notFound();
		return tool;
	},
	head: ({ params }) => {
		const tool = getTool(params.toolId);
		if (!tool)
			return pageHead({
				path: "/",
				title: "404 Not Found",
				description: "お探しのページは見つかりませんでした",
			});
		const hasOgp = !tool.id.startsWith("minify-") && tool.id !== "format-html";
		return pageHead({
			path: `/${tool.id}`,
			title: tool.title,
			description: tool.description,
			ogImage: hasOgp ? `/ogp/ogp-${tool.id}.png` : "/ogp/ogp-top.png",
		});
	},
	component: ToolRoute,
});

function ToolRoute() {
	const tool = Route.useLoaderData();
	return <ToolPage tool={tool} />;
}

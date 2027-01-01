import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "string-utility",
		compatibilityDate: "2026-12-29",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@tanstack/react-start/server-entry",
		// workers.dev URL（本番・プレビュー）は公開せず、カスタムドメインでのみ配信する
		workersDev: false,
		previewUrls: false,
		domains: [
			{ hostname: "string-utility.com", production: true, previews: false },
			{ hostname: "www.string-utility.com", production: true, previews: false },
		],
		observability: {
			enabled: true,
			logs: { enabled: true, headSamplingRate: 1 },
			traces: { enabled: true, headSamplingRate: 0.01 },
		},
	},
});

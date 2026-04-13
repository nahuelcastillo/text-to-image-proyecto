export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		const pathname = url.pathname;

		// Favicon
		if (pathname === "/favicon.ico") {
			return new Response(null, { status: 204 });
		}

		// Ruta para generar imágenes
		if (pathname.startsWith("/api/image")) {
			const prompt = url.searchParams.get("prompt") || "";

			const inputs = {
				prompt: prompt,
			};

			try {
				const response = await env.AI.run(
					"@cf/stabilityai/stable-diffusion-xl-base-1.0",
					inputs,
				);

				return new Response(response, {
					headers: {
						"content-type": "image/png",
					},
				});
			} catch (error) {
				console.error("Error generando imagen:", error);
				return new Response("Error al generar la imagen", {
					status: 500,
				});
			}
		}

		// Servir archivos estáticos desde la carpeta public
		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;

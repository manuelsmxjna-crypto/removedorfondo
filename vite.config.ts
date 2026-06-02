import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

const crossOriginIsolation = (): Plugin => ({
	name: 'cross-origin-isolation',
	configureServer(server) {
		server.middlewares.use((_req, res, next) => {
			res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
			res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
			res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
			next();
		});
	},
	configurePreviewServer(server) {
		server.middlewares.use((_req, res, next) => {
			res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
			res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
			res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
			next();
		});
	}
});

export default defineConfig({
	plugins: [tailwindcss(), sveltekit(), crossOriginIsolation()],
	worker: {
		format: 'es'
	},
	optimizeDeps: {
		exclude: ['onnxruntime-web', '@huggingface/transformers']
	},
	server: {
		fs: {
			allow: ['..']
		}
	}
});

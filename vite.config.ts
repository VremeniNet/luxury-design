import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
	base: './',

	plugins: [
		react(),

		{
			name: 'sveltia-cms-admin',

			configureServer(server) {
				server.middlewares.use((req, _res, next) => {
					if (req.url === '/admin' || req.url === '/admin/') {
						req.url = '/admin/index.html'
					}

					next()
				})
			},
		},
	],
})

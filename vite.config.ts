import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        user: './index-user.html',
        // partner: './index-partner.html',
        // admin: './index-admin.html',
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
      },
    },
  },
  server: {
    // proxy: {
    //   "/api/images": "http://localhost:3000/"
    // }
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '') // Remove /api prefix when forwarding to backend
      }
    }
  }
  // base: "/viteSample/",
});


//
// The below is working - but no separate build per application -- common build
//
// import path from "path";
// import react from "@vitejs/plugin-react";
// import { defineConfig } from "vite";

// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   server: {
//     proxy: {
//       "/images": "http://localhost:3000"
//     }
//   }
//   // base: "/viteSample/",
// });


/* The below is for enabling https for vite */
// import path from "path";
// import react from "@vitejs/plugin-react";
// import { defineConfig } from "vite";
// import fs from 'fs';

// export default defineConfig({
//   plugins: [react()],
//   // server: {
//   //   allowedHosts: ['4488a98a2d76.ngrok-free.app'], // 👈 add your ngrok host here
//   // },
//   server: {
//     https: {
//       // key: fs.readFileSync('../backend/ssl/server.key'),  // path to backend cert
//       key: fs.readFileSync('./ssl/server.key'),  // path to backend cert
//       cert: fs.readFileSync('./ssl/server.cert'),
//     },
//     port: 5173,
//   },
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   // base: "/viteSample/",
// });

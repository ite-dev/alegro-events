import { defineConfig } from "vite";
import FullReload from "vite-plugin-full-reload";

export default defineConfig({
    root: "./",
    plugins: [
        FullReload(["public/css/**/*.css"]),
    ],
    build: {
        target: "es2018",
        sourcemap: false,
        cssCodeSplit: true,
        assetsInlineLimit: 4096,
        rollupOptions: {
            input: {
                main: "index.html",
                gallery: "pages/gallery.html",
                events: "pages/events.html",
                weddings: "pages/weddings.html",
                henna: "pages/henna.html",
                barbatmitzvah: "pages/bar-bat-mitzvah.html",
                culinary: "pages/culinary.html",
                contactUs: "pages/contact-us.html",
                aboutUs: "pages/about-us.html",
                "404": "404.html",
            },
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules")) return "vendor";
                    if (id.includes("/src/js/") && id.endsWith(".css")) return "styles";
                },
                chunkFileNames: "assets/js/[name]-[hash].js",
                entryFileNames: "assets/js/[name]-[hash].js",
                assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
            },
        },
        emptyOutDir: true,
    },
    base: "/",
});

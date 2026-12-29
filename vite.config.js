import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// تنظیمات Vite برای پروژه ری‌اکت
// base: "./"      ⇒ مسیرها نسبی می‌شوند تا روی GitHub Pages هم درست کار کند
// outDir: "docs"  ⇒ خروجی build داخل پوشه docs ساخته می‌شود تا GitHub Pages
//                   بتواند مستقیم از شاخه main و پوشه docs آن را منتشر کند
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});

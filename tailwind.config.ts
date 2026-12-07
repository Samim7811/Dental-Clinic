import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ocean: "#087ECA", mint: "#00C9A7", ink: "#102A43" }, fontFamily: { sans: ["Arial", "sans-serif"] } } }, plugins: [] };
export default config;

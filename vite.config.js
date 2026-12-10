import { defineConfig } from "vite";
import Handlebars from "vite-plugin-handlebars";
import getPageContext from "./src/data/index.js";

export default defineConfig({
    base: '',
    plugins: [
        new Handlebars({
            partialDirectory: "src/components",
            context: getPageContext,
        })
    ]
});

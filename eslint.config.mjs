import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["playlist-maker/**/*.js"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { 
        globals: {
            ...globals.browser,
            validarFormato: "readonly",
            checarLink: "readonly",
            checarNome: "readonly",
            checarEmail: "readonly",
            fazerLogout: "readonly"
        } 
    },
    rules: {
        "no-unused-vars": "off",
        "no-undef": "warn",
        "no-useless-assignment": "off"
    }
  }
]);
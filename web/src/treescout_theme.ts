import * as channel from "./channel.ts";
import {user_settings} from "./user_settings.ts";

// The TreeScout accent palettes. `code` matches UserProfile.TREESCOUT_ACCENT_* on
// the server; `name` is the value written to the root `data-ts-palette` attribute
// that web/styles/treescout.css keys its token overrides on. Forest is the default.
type Palette = {code: number; name: string; label: string; swatch: string};

const FOREST: Palette = {code: 1, name: "forest", label: "Deep Forest", swatch: "#16a34a"};

const palettes: Palette[] = [
    FOREST,
    {code: 2, name: "ocean", label: "Ocean", swatch: "#0891b2"},
    {code: 3, name: "indigo", label: "Indigo", swatch: "#4f46e5"},
    {code: 4, name: "berry", label: "Berry", swatch: "#c026d3"},
    {code: 5, name: "amber", label: "Amber", swatch: "#d97706"},
];

function palette_for(code: number): Palette {
    return palettes.find((palette) => palette.code === code) ?? FOREST;
}

export function apply_accent_theme(code: number): void {
    document.documentElement.dataset.tsPalette = palette_for(code).name;
}

function save_accent_theme(code: number): void {
    user_settings.treescout_accent_theme = code;
    apply_accent_theme(code);
    channel.patch({
        url: "/json/settings",
        data: {treescout_accent_theme: code},
    });
}

function build_picker(): void {
    if (document.body === null || document.querySelector(".ts-palette-picker") !== null) {
        return;
    }

    const menu = document.createElement("div");
    menu.className = "ts-palette-menu";
    menu.hidden = true;

    for (const palette of palettes) {
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "ts-palette-swatch";
        swatch.style.backgroundColor = palette.swatch;
        swatch.title = palette.label;
        swatch.setAttribute("aria-label", palette.label);
        swatch.addEventListener("click", () => {
            save_accent_theme(palette.code);
            menu.hidden = true;
        });
        menu.append(swatch);
    }

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "ts-palette-toggle";
    toggle.setAttribute("aria-label", "Accent theme");
    toggle.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
    });

    const picker = document.createElement("div");
    picker.className = "ts-palette-picker";
    picker.append(menu, toggle);
    document.body.append(picker);
}

export function initialize(): void {
    apply_accent_theme(user_settings.treescout_accent_theme);
    build_picker();
}

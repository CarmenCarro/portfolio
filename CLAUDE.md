# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

No build, lint, or test tooling exists. There is no `package.json`, bundler, or test runner.

- View the site: open `index.html` directly in a browser. No server is required.
- Check changes: reload the page in the browser, in both light and dark mode (the toggle in the header, or the OS preference when no manual choice has been saved).

## Architecture

Static portfolio site in Spanish (`lang="es"`): plain HTML, CSS, and vanilla JavaScript, with no dependencies. The content is in `index.html`; `estilos.css` holds all styles; `script.js` holds the behavior; `imagenes/` holds the project images.

### Theme system (light/dark)

The theme is spread across three files. Change them together.

- **`estilos.css`**: all colors are CSS custom properties. `:root` defines the light palette and `[data-theme="dark"]` overrides the same variables. Components must use `var(--color-...)`, never hardcoded hex values. Adding a color means adding it to both blocks.
- **`index.html` `<head>`**: an inline script runs before the stylesheet loads. It sets `data-theme` on `<html>` from `localStorage` (key `tema`), falling back to `prefers-color-scheme`. Keep it inline and before the CSS link so the page does not flash the wrong theme on load.
- **`script.js`**: wires the `#toggle-tema` button, which flips `data-theme`, saves the choice to `localStorage`, and updates `aria-pressed`. The label stays fixed ("Modo oscuro"). It also listens for OS preference changes, but only applies them while the user has not saved a manual choice.

The toggle icons (sun and moon SVGs) are shown or hidden by CSS selectors on `[data-theme="dark"]`. The script does not touch them.

### Accessibility

The site includes a skip link (`.saltar`, the first element in `body`) and `:focus` / `:focus-visible` styles that use theme variables. Keep these working when changing the header, navigation, or links.

## Reglas de accesibilidad

- HTML semántico: botones para acciones, enlaces para navegar, encabezados en orden.
- Todo se puede usar con teclado y el foco siempre se ve.
- Contraste mínimo de 4,5:1 en el texto y de 3:1 en los bordes de los controles, en modo claro y en oscuro.
- Los controles con estado lo anuncian (por ejemplo, `aria-pressed` en un botón que se activa y se desactiva).
- No cambies `main`: trabaja siempre en la rama en la que estás.

## Reglas de desarrollo

- Escribe el contenido, los comentarios y los mensajes de commit en español.
- No hagas push ni abras PR sin que el usuario lo pida.

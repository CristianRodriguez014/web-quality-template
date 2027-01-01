# Web Quality Template

Plantilla base para desarrollar sitios web con buenas prácticas de calidad, validación y pruebas automatizadas.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- ESLint
- HTML Validate
- Playwright
- Lighthouse CI
- GitHub Actions

## Funcionalidades

- Análisis estático de JavaScript con ESLint.
- Validación de HTML.
- Pruebas automatizadas E2E con Playwright.
- Auditorías de rendimiento, accesibilidad, buenas prácticas y SEO con Lighthouse.
- Integración continua mediante GitHub Actions.

## Requisitos

- Node.js.
- npm.
- Git.

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/CristianRodriguez014/web-quality-template.git
```

Entra en la carpeta:

```bash
cd web-quality-template
```

Instala las dependencias:

```bash
npm install
```

Instala Chromium para Playwright:

```bash
npx playwright install chromium
```

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run lint` | Analiza el código JavaScript. |
| `npm run lint:html` | Valida el HTML. |
| `npm test` | Ejecuta las pruebas automatizadas. |
| `npm run lighthouse` | Ejecuta auditorías Lighthouse CI. |

## Integración continua

GitHub Actions ejecuta automáticamente:

1. Instalación de dependencias.
2. ESLint.
3. HTML Validate.
4. Pruebas E2E con Playwright.

Se ejecuta al realizar push a `main` y al crear pull requests dirigidos a `main`.

## Resultados de calidad

Última auditoría Lighthouse:

- Performance: 100.
- Accessibility: 100.
- Best Practices: 100.
- SEO: 100.

Los resultados corresponden a la versión auditada de esta plantilla y pueden variar según el entorno.

## Objetivo del proyecto

Esta plantilla sirve como punto de partida para desarrollar sitios web pequeños y medianos, incorporando controles básicos de calidad desde el inicio.

## Autor

Cristian Rodriguez
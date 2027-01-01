# Informe de Calidad — Web Quality Template

## 1. Información general

**Proyecto:** Web Quality Template
**Tipo:** Plantilla de desarrollo web y aseguramiento de calidad.
**Tecnologías:** HTML5, CSS3, JavaScript, ESLint, HTML Validate, Playwright y Lighthouse CI.

## 2. Objetivo

Verificar el funcionamiento básico de la plantilla mediante análisis estático, validación HTML, pruebas automatizadas y auditorías Lighthouse.

## 3. Pruebas realizadas

| Herramienta | Verificación | Resultado |
|---|---|---|
| ESLint | Análisis estático de JavaScript | Correcto |
| HTML Validate | Validación del documento HTML | Correcto |
| Playwright | Pruebas automatizadas E2E | 2 pruebas aprobadas |
| GitHub Actions | Ejecución automática de controles | Correcto |
| Lighthouse CI | Auditoría de calidad web | Correcto |

## 4. Hallazgos iniciales

Durante la primera auditoría se identificaron los siguientes problemas:

- Referencia incorrecta a la hoja de estilos CSS.
- Ausencia de un favicon.
- Avisos relacionados con encabezados HTTP de seguridad.

## 5. Correcciones realizadas

1. Se corrigió la ruta de la hoja de estilos para apuntar a `css/style.css`.
2. Se creó el archivo `favicon.svg` y se añadió su referencia en el HTML.
3. Se verificó la carga de ambos recursos desde Chrome DevTools, obteniendo respuestas HTTP 200.

Los encabezados de seguridad se dejaron como consideraciones para futuros despliegues, ya que su configuración depende del alojamiento y del uso de HTTPS.

## 6. Comparación de Lighthouse

| Categoría | Antes | Después |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 100 |
| SEO | 100 | 100 |

## 7. Resultado final

La segunda auditoría obtuvo una puntuación de 100 en las cuatro categorías evaluadas.

Las correcciones permitieron solucionar los problemas de carga identificados inicialmente y mejorar la puntuación de buenas prácticas.

## 8. Conclusión

La plantilla cuenta con una base funcional de validación y pruebas automatizadas.

Puede utilizarse como punto de partida para nuevos proyectos web, incorporando controles de calidad durante el desarrollo.

Este informe refleja las verificaciones realizadas sobre la versión auditada del proyecto.
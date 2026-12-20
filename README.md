# Mi Semana · descargas

**Mi Semana** es la app gratuita de [Ranvi Lab](https://wilsonrpinillos-star.github.io/Mi_Semana_App_Descargas/) para planificar tu
semana, avanzar con foco y revisar cómo te fue. Funciona en Mac y Windows, sin cuentas y sin nube: tus datos se quedan en tu
computador.

- **Descargar:** https://wilsonrpinillos-star.github.io/Mi_Semana_App_Descargas/
- **Versiones:** pestaña [Releases](../../releases) (instaladores `.dmg` y `.exe` con sus huellas SHA-256).
- **Soporte e ideas:** [Issues](../../issues) (sin datos personales reales).
- **Licencia de uso:** [LICENSE](LICENSE).

Este repositorio solo contiene lo publicado: la página de descarga, `version.json` y los instaladores. El código fuente es privado.

---

# Landing de Mi Semana

Página estática de descarga (HTML + CSS + JS sin dependencias; fuentes Sora e Inter alojadas aquí; sin recursos de terceros).
Se publica en el repositorio público `Mi_Semana_App_Descargas` (GitHub Pages) con `scripts/publicar-release.sh`, que además
genera `version.json` (lo que lee la propia página y el aviso de versión nueva de la app). Las capturas son de la app con
datos ficticios. Marca: tokens de `ranvi-lab.css` (copia del archivo de `Marca/`, sin la importación de fuentes externas).

Probar en local: `cd landing && python3 -m http.server 5190` y abrir http://127.0.0.1:5190/.

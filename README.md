# Mi Semana · descargas

**Mi Semana** es la app gratuita de Ranvi Lab para planificar tu semana, avanzar con un foco a la vez y revisar cómo te fue. Sin
cuentas ni servidores: tus datos se quedan en tu Mac.

- **Descargar:** https://wilsonrpinillos-star.github.io/Mi_Semana_App_Descargas/ (Mac con chip Apple, macOS 12 o superior)
- **Manual de uso:** [en línea](https://wilsonrpinillos-star.github.io/Mi_Semana_App_Descargas/manual/) · [PDF](manual/Manual-Mi-Semana.pdf)
- **Versiones:** [Releases](../../releases), con sus huellas SHA-256
- **Soporte e ideas:** «Ayuda y soporte» dentro de la app, o [Issues](../../issues) (es público: no incluyas datos personales)
- **Licencia de uso:** [LICENSE](LICENSE)

Aquí solo está lo publicado: la página, el manual, `version.json` y los instaladores. El código fuente es privado.

## Para quien mantiene la página

HTML, CSS y JS sin dependencias ni recursos de terceros. GitHub Pages publica la rama `main` tal cual.

| Archivo | Qué es |
|---|---|
| `index.html`, `css/landing.css`, `js/landing.js` | La landing |
| `manual/index.html`, `css/manual.css` | El manual; la misma página se imprime en A4 y da el PDF |
| `licencia/index.html` | El texto de `LICENSE` como página del sitio: si cambia uno, se cambia el otro |
| `css/ranvi-lab.css`, `fuentes/`, `img/marca/` | Marca Ranvi Lab (copia de `Marca/`, sin fuentes externas) |
| `img/app/` | Capturas de la app con datos ficticios |
| `version.json` | Lo leen la página y el aviso de versión nueva de la app. Lo escribe `scripts/publicar-release.sh` del repositorio del código: no editar a mano |

Ver en local y rehacer el PDF tras cambiar el manual:

```bash
python3 -m http.server 5190 --bind 127.0.0.1
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=manual/Manual-Mi-Semana.pdf http://127.0.0.1:5190/manual/
```

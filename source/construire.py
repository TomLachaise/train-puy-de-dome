# Assemble les 3 étapes + la police Arimo (équivalent d'Arial) en UN seul fichier HTML autonome.
# Usage : python3 construire.py [fichier_de_sortie]
import base64, os, sys
ici = os.path.dirname(os.path.abspath(__file__))
lire = lambda n: open(os.path.join(ici, n), encoding="utf-8").read()

polices = []
for poids in ("400", "700"):
    for style in ("normal", "italic"):
        f = os.path.join(ici, "polices", f"arimo-latin-{poids}-{style}.woff2")
        b64 = base64.b64encode(open(f, "rb").read()).decode()
        polices.append(
            f'@font-face {{ font-family: "Arimo"; font-style: {style}; '
            f'font-weight: {poids}; font-display: swap; '
            f'src: url(data:font/woff2;base64,{b64}) format("woff2"); }}')

photo = "data:image/jpeg;base64," + base64.b64encode(
    open(os.path.join(ici, "photo-bandeau.jpg"), "rb").read()).decode()

html = (lire("etape3-affichage.html")
        .replace("/*@@PHOTO@@*/", photo)
        .replace("/*@@POLICES@@*/", "\n  ".join(polices))
        .replace("/*@@DONNEES@@*/", lire("etape1-donnees.js"))
        .replace("/*@@CALCUL@@*/", lire("etape2-calcul.js")))
sortie = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ici, "apercu-etape3.html")
open(sortie, "w", encoding="utf-8").write(html)
print(sortie, len(html) // 1024, "Ko")

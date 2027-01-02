# Vision board bento

Outil mobile pour composer un vision board en format bento (story, posts, carré, 16:9, fond iPhone, Pinterest, A4) et l'exporter en image.
Les photos restent sur l'appareil.

L'outil fonctionne hors ligne après une première visite. Sur iPhone : ouvrir la page dans Safari, puis Partager > Sur l'écran d'accueil.

## Stickers

On choisit une image, le fond est enlevé sur l'appareil (rien n'est envoyé), puis on place le sticker sur le board.
Les outils de détourage (60 Mo, dossier `detourage/`) sont téléchargés une fois puis gardés hors ligne :

- modèle `silueta.onnx`, version allégée de [U²-Net](https://github.com/xuebinqin/U-2-Net) (Apache 2.0), distribuée par [rembg](https://github.com/danielgatis/rembg)
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT)

Si ces fichiers changent, changer aussi le nom du cache `vb-detourage-1` dans `sw.js` et `index.html`.

## Polices

Dossier `polices/`, toutes sous licence SIL Open Font License : Bricolage Grotesque, Young Serif, Caveat, Pacifico, Anton, Shrikhand, Instrument Serif, Courier Prime.

## Modifier

Site statique, sans étape de build. Après une modification, changer `VERSION` dans `sw.js` pour que les appareils reçoivent la mise à jour.

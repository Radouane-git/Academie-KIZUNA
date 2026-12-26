"""Où trouver Chrome et où ranger les fichiers de recette, sous Linux comme sous Windows.

- Variable d'environnement KOTSU_CHROME : chemin de Chrome imposé (prioritaire).
- Sinon Linux : /usr/bin/google-chrome (comme avant).
- Sinon Windows : les emplacements habituels de Chrome.
DOSSIER : dossier temporaire du système (/tmp sous Linux).
"""
import os
import tempfile

_CANDIDATS = [
    os.environ.get("KOTSU_CHROME", ""),
    os.environ.get("KIZUNA_CHROME", ""),   # ancien nom (avant la 0.39)
    "/usr/bin/google-chrome",
    os.path.join(os.environ.get("PROGRAMFILES", r"C:\Program Files"), r"Google\Chrome\Application\chrome.exe"),
    os.path.join(os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)"), r"Google\Chrome\Application\chrome.exe"),
    os.path.join(os.environ.get("LOCALAPPDATA", ""), r"Google\Chrome\Application\chrome.exe"),
]

CHROME = next((c for c in _CANDIDATS if c and os.path.isfile(c)), "/usr/bin/google-chrome")
DOSSIER = tempfile.gettempdir()

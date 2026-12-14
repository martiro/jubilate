#!/usr/bin/env python3
"""
Crea (o aggiorna) il file canti.json nella cartella dei canti sul NAS.

Serve solo se il server del NAS NON mostra l'elenco dei file della cartella.
Se lo mostra, l'app legge numero e titolo direttamente dai nomi dei file.

Uso:   python3 crea-canti-json.py /percorso/della/cartella/canti
I file vanno chiamati "128 - Te lodiamo Trinità.mp3": numero del libretto e titolo
vengono letti dal nome. Se canti.json esiste già, le licenze scritte a mano restano.
"""
import json, re, sys
from pathlib import Path

AUDIO = {'.mp3', '.m4a', '.aac', '.ogg', '.oga', '.opus', '.wav', '.flac'}
cartella = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
dest = cartella / 'canti.json'

vecchi = {}
if dest.exists():
    for c in json.loads(dest.read_text(encoding='utf-8')).get('canti', []):
        vecchi[c.get('file')] = c

canti = []
for f in sorted(cartella.iterdir(), key=lambda p: p.name.lower()):
    if f.suffix.lower() not in AUDIO:
        continue
    nome = f.stem.replace('_', ' ').strip()
    m = re.match(r'^(\d+[a-zA-Z]?)\s*[-–.)]?\s+(.+)$', nome) or re.match(r'^(\d+[a-zA-Z]?)\s*[-–.)]\s*(.+)$', nome)
    numero, titolo = (m.group(1), m.group(2).strip()) if m else ('', nome)
    v = vecchi.get(f.name, {})
    canti.append({'file': f.name, 'numero': v.get('numero', numero), 'titolo': v.get('titolo', titolo),
                  'licenza': v.get('licenza', '')})

dest.write_text(json.dumps({'canti': canti}, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'Scritto {dest} con {len(canti)} canti.')

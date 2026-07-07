from pathlib import Path
import json
import sys

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('BookSwap_Frontend_Application_Delivery')
required = [
    'src', 'public', 'screenshots', 'index.html', 'package.json', 'vite.config.js', 'README.md'
]
missing = [item for item in required if not (root / item).exists()]
if missing:
    print('Missing required delivery items:')
    for item in missing:
        print('- ' + item)
    raise SystemExit(1)

package = json.loads((root / 'package.json').read_text(encoding='utf-8'))
for script in ['dev', 'build', 'preview']:
    if script not in package.get('scripts', {}):
        print('Missing package script: ' + script)
        raise SystemExit(1)

readme = (root / 'README.md').read_text(encoding='utf-8').lower()
for phrase in ['setup', 'routes', 'demo accounts', 'data reset', 'responsive', 'accessibility']:
    if phrase not in readme:
        print('README is missing section: ' + phrase)
        raise SystemExit(1)

print('Static delivery checks passed.')

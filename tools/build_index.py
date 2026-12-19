#!/usr/bin/env python3
"""Rebuilds data/index.json from every file in data/tests/.

Run after adding or editing a test:   python tools/build_index.py
(Python 3 only, no extra packages.)
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TESTS = os.path.join(ROOT, 'data', 'tests')
OUT = os.path.join(ROOT, 'data', 'index.json')

items = []
for name in sorted(os.listdir(TESTS)):
    if not name.endswith('.json') or name.startswith('_'):
        continue
    with open(os.path.join(TESTS, name), encoding='utf-8') as f:
        t = json.load(f)
    qs = sum(len(s['questions']) for s in t['sections'])
    m = t.get('marking', {'correct': 1, 'wrong': 0})
    meta = t.get('meta', {})
    items.append({
        'id': t['id'],
        'file': 'data/tests/' + name,
        'title': t['title'],
        'cat': meta.get('cat', 'other'),
        'exam': meta.get('exam', ''),
        'examId': meta.get('examId', ''),
        'type': meta.get('type', 'full'),
        'free': meta.get('free', True),
        'level': meta.get('level', ''),
        'questions': qs,
        'minutes': t['duration'],
        'marks': round(qs * m['correct'], 2),
        'wrong': m.get('wrong', 0),
        'sections': len(t['sections']),
        'sectionwise': bool(t.get('sectionwise')),
    })

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump({'tests': items}, f, ensure_ascii=False, indent=1)
print('index.json rebuilt with %d test(s)' % len(items))

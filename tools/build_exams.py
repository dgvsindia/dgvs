#!/usr/bin/env python3
"""Builds data/exams.json and data/categories.json from exam_meta.py and exam_list.py.
Run after editing those files:   python tools/build_exams.py"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import exam_meta as M, exam_list as L

def pair(t): return {'en': t[0], 'hi': t[1]}

cats = [{'id': c[0], 'icon': c[1], 'color': c[2], 'name': pair(c[3]), 'desc': pair(c[4])} for c in M.CATS]
bodies = {}
for k, v in M.BODIES.items(): bodies[k] = {'en': v[0], 'hi': v[1], 'site': v[2]}
quals = {k: pair(v) for k, v in M.QUALS.items()}
subjects = {}
for k, v in M.SUBJECTS.items():
    d = pair(v)
    if k in M.TOPICS: d['topics'] = {'en': M.TOPICS[k][0], 'hi': M.TOPICS[k][1]}
    subjects[k] = d
stages = {k: pair(v) for k, v in M.STAGES.items()}

exams, ids = [], set()
for line in L.EXAMS.strip().splitlines():
    f = [x.strip() for x in line.split('|')]
    if len(f) < 9: f += [''] * (9 - len(f))
    eid, cat, en, hi, full, body, qual, subj, flags = f[:9]
    assert cat in [c[0] for c in M.CATS], (eid, cat)
    assert eid not in ids, eid; ids.add(eid)
    if '~' in body:
        e, h = body.split('~'); bkey = eid + '-body'; bodies[bkey] = {'en': e, 'hi': h, 'site': ''}; body = bkey
    assert body in bodies and qual in quals, (eid, body, qual)
    sl = [s for s in subj.split(',') if s]
    for s in sl: assert s in subjects, (eid, s)
    ex = {'id': eid, 'cat': cat, 'n': {'en': en, 'hi': hi}, 'full': full, 'body': body, 'qual': qual, 'subj': sl}
    fl = flags.split(',')
    if 'p' in fl: ex['pop'] = True
    for x in fl:
        if x.startswith('also='): ex['also'] = x[5:].split('+')
    if eid in M.PATTERNS:
        st = []
        for (n, q, m, t, neg, sec) in M.PATTERNS[eid]:
            st.append({'n': {'en': n, 'hi': M.STAGE_HI.get(n, n)}, 'q': q, 'm': m, 't': t, 'neg': neg, 'sec': [[a, b] for a, b in sec]})
        ex['pattern'] = st
    exams.append(ex)

with open(os.path.join(ROOT, 'data', 'exams.json'), 'w', encoding='utf-8') as fh:
    json.dump({'bodies': bodies, 'quals': quals, 'subjects': subjects, 'stages': stages, 'exams': exams}, fh, ensure_ascii=False, separators=(',', ':'))
with open(os.path.join(ROOT, 'data', 'categories.json'), 'w', encoding='utf-8') as fh:
    json.dump({'categories': cats}, fh, ensure_ascii=False, indent=1)
print('exams.json: %d exams, %d categories' % (len(exams), len(cats)))

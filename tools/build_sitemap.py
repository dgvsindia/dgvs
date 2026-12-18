#!/usr/bin/env python3
"""Writes sitemap.xml and robots.txt.   Usage: python tools/build_sitemap.py https://yourdomain.com"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = (sys.argv[1] if len(sys.argv) > 1 else 'https://YOUR-DOMAIN').rstrip('/')
pages = ['', 'exams.html', 'tests.html', 'test-series.html', 'quiz.html', 'notes.html', 'about.html', 'contact.html', 'privacy.html', 'terms.html', 'disclaimer.html']
exams = json.load(open(os.path.join(ROOT, 'data', 'exams.json'), encoding='utf-8'))['exams']
urls = [base + '/' + p for p in pages] + [base + '/exam-info.html?e=' + e['id'] for e in exams]
with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u in urls: f.write('<url><loc>%s</loc></url>\n' % u.replace('&', '&amp;'))
    f.write('</urlset>\n')
with open(os.path.join(ROOT, 'robots.txt'), 'w') as f: f.write('User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n' % base)
print('sitemap.xml with %d URLs' % len(urls))

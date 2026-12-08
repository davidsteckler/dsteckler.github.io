"""Check the geometry students discover at every starting point."""
import json
import math
from pathlib import Path
import subprocess

HERE = Path(__file__).parent
lesson = json.loads(subprocess.check_output([
    'node', '-e',
    "const l=require('./lesson.js');console.log(JSON.stringify({center:l.centerCode,starts:l.starts.map(s=>({...s,steps:l.makeSteps(s)}))}))"
], cwd=HERE, text=True))


def run(code):
    t = dict(x=0., y=0., heading=0., pen=True, lines=[])
    def move(x, y):
        if t['pen']:
            t['lines'].append((round(t['x']), round(t['y']), round(x), round(y)))
        t['x'], t['y'] = x, y
    def forward(d):
        h = math.radians(t['heading'])
        move(t['x'] + d*math.cos(h), t['y'] + d*math.sin(h))
    env = dict(penup=lambda: t.update(pen=False), pendown=lambda: t.update(pen=True),
               goto=move, seth=lambda h: t.update(heading=h % 360), forward=forward,
               backward=lambda d: forward(-d), left=lambda d: t.update(heading=(t['heading']+d) % 360),
               right=lambda d: t.update(heading=(t['heading']-d) % 360))
    exec(compile(code, '<student checkpoint>', 'exec'), env)
    t['x'], t['y'] = round(t['x']), round(t['y'])
    return t


def full_dividers(t):
    return {x for x, y, X, Y in t['lines'] if x == X and {y, Y} == {-200, 200}}


center2 = run(lesson['center'].replace('range(3)', 'range(2)'))
assert (center2['x'], center2['y'], center2['heading']) == (0, 0, 270)
center3 = run(lesson['center'])
assert full_dividers(center3) == set()
assert set(center3['lines']) == set(run(lesson['center'].replace('range(3)', 'range(6)'))['lines'])
for start in lesson['starts']:
    states = {s['tab']: run(s['expected']) for s in start['steps'] if s['expected'] is not None}
    initial = states['Move to your X']
    assert (initial['x'], initial['y'], initial['heading']) == (start['x'], start['y'], start['heading'])
    assert initial['lines'] == []
    assert full_dividers(states['Draw one line']) == {start['x']}
    broken = next(s['expected'] for s in start['steps'] if s['tab'] == 'Test the rectangle')
    twice = run(broken.replace('range(3)', 'range(2)'))
    assert (twice['x'], twice['y'], twice['heading']) == (start['x'], start['y'], start['heading'])
    assert full_dividers(states['Test the rectangle']) == {start['x'], 0}
    retrace = states['Retrace the line']
    ready = states['Restore the direction']
    assert (retrace['x'], retrace['y']) == (0, start['y'])
    assert retrace['heading'] != start['heading']
    assert (ready['x'], ready['y'], ready['heading'], ready['pen']) == (0, start['y'], start['heading'], False)
    assert full_dividers(states['Repeat the fixed pattern']) == {-100, 0, 100}
    assert all(x == X and {y, Y} == {-200, 200} for x, y, X, Y in states['Repeat the fixed pattern']['lines'])
    final = run(start['steps'][-1]['expected'])
    assert (final['x'], final['y'], final['heading']) == (200, 200, 270)
    print(start['id'] + ': every checkpoint runs; rectangle cycle, repeat-ready state, and final drawing pass')

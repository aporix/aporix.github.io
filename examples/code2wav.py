from itertools import pairwise

up, trim = 1920, 555
cuts = [0, 4, 29, 54, 79, 104, 116]
reference = list(range(cuts[-1] * up - trim))

def stitch(repair):
    out = []
    for sent, end in pairwise(cuts):
        history = min(25, sent)
        left = sent - history
        window = range(left * up, end * up - trim)
        skip = history * up
        if repair:
            shortfall = (end - left) * up - len(window)
            skip = max(0, skip - shortfall)
        out.extend(window[skip:])
    return out

before, after = stitch(False), stitch(True)
print(len(reference), len(before), len(after))
print(before[7123:7128])
print(after[7123:7128])
assert after == reference

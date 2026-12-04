#!/bin/bash
# running-back-enabled copy -> /home/claude/snap/rb.html (the publish build is never touched)
cd /home/claude/p40b
sed "s/^#r(\"addEventListener('resize',resize);addEventListener('orientationchange'\", M('m2\([78][0-9]\).js')/r(\"addEventListener('resize',resize);addEventListener('orientationchange'\", M('m2\1.js')/" p47.py > /tmp/p47rb.py
cp p47.py /tmp/p47keep.py; cp /tmp/p47rb.py p47.py
OUTP=/home/claude/snap/rb.html OUTJS=/home/claude/snap/rb.js python3 patch3.py | tail -1
cp /tmp/p47keep.py p47.py
grep -c rbcOvr /home/claude/snap/rb.html

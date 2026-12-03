#!/usr/bin/env bash
# Vẽ các tấm hình cho Mướp qua gen_image.py (tự xếp hàng sau các job vẽ khác trên máy).
set -u
cd /home/leesanhoon/projects/muop/design/raw
PY=/home/leesanhoon/douyin-vi/.venv/bin/python
GEN=/home/leesanhoon/douyin-vi/gen_image.py
STYLE="Mobile game art style: thick dark brown outlines, bold cel shading with glossy highlights, saturated warm colors, polished 2D casual game sprite, same look as a cute chibi cartoon mobile game."
SHEET="Full body, same character and same angle in all 4 cells of a 2x2 grid: top-left happy smiling eyes closed, top-right neutral curious sitting, bottom-left sad hungry teary sitting, bottom-right curled up sleeping. Each cell on flat pure white background, no ground shadow, no text, no borders, lots of space between cells."
CAT="orange tabby cat (Vietnamese street cat), brown-orange stripes, M marking on forehead, cream belly, big round glossy eyes, pink nose"
draw() { # name prompt
  [ -s "$1.png" ] && { echo "skip $1"; return; }
  for try in 1 2; do
    $PY $GEN "$2" "$1.png" > "$1.log" 2>&1
    [ -s "$1.png" ] && { echo "ok $1"; return; }
    echo "retry $1 ($(tail -1 $1.log | cut -c1-120))"
  done
  echo "FAIL $1"
}
draw lucsi "Character expression sheet of one cute chibi ADULT $CAT, sporty strong version: red headband with ribbon ends, slightly muscular arms, confident. $STYLE $SHEET"
draw mummim "Character expression sheet of one cute chibi ADULT $CAT, very chubby round fat version with big round belly, puffy cheeks and rosy blush. $STYLE $SHEET"
draw bui "Character expression sheet of one cute chibi ADULT $CAT, scruffy street-tough alley cat version: messy spiky fur tufts, one notched ear, small bandage plaster on cheek, still cute. $STYLE $SHEET"
draw ngoan "Character expression sheet of one cute chibi ADULT $CAT, neat well-groomed good cat version: shiny fluffy fur, red collar with a small golden bell, elegant posture. $STYLE $SHEET"
draw room-day "Cozy Vietnamese apartment balcony corner scene for a virtual pet game background, wide 16:9, daytime: patterned encaustic cement floor tiles (gach bong) in warm beige and terracotta, green-painted wooden window with blue sky and clouds, dark green iron balcony railing, potted plants, a small blue cat litter tray at the left bottom corner, an orange cat food bowl at the right bottom corner, empty open floor space in the center for a character. $STYLE No characters, no animals, no text."
draw room-night "Cozy Vietnamese apartment balcony corner scene for a virtual pet game background, wide 16:9, NIGHT time: patterned encaustic cement floor tiles (gach bong) in warm beige and terracotta lit by a warm lamp, green-painted wooden window showing a dark blue night sky with moon and stars, dark green iron balcony railing, potted plants, a small blue cat litter tray at the left bottom corner, an orange cat food bowl at the right bottom corner, empty open floor space in the center. $STYLE No characters, no animals, no text."
echo DONE

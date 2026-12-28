#!/bin/bash
# comp.sh FRAMES_PATTERN BACKGROUND(image or video) WIDTH HEIGHT OUT.mp4 [XFOCUS 0..1]
# Puts footage behind the arch. The footage starts smaller, so it sits inside the opening, and grows to full frame.
F=$1 B=$2 W=$3 H=$4 O=$5 X=${6:-0.5}
case "$B" in *.jpg|*.jpeg|*.png) IN=(-loop 1 -framerate 30 -t 4 -i "$B");; *) IN=(-i "$B");; esac
# E is the camera's own easing in arch.py; footage fills the frame just before the opening does.
E="(0.18*min(t/3.367\,1)+0.82*pow(min(t/3.367\,1)\,2.3))"
Z="(0.66+0.34*(1-pow(1-min($E/0.66\,1)\,1.5)))"
ffmpeg -v error -y "${IN[@]}" -framerate 30 -i "$F" -filter_complex "[0:v]fps=30,scale=$W:$H:force_original_aspect_ratio=increase:flags=lanczos,crop=$W:$H:(iw-$W)*$X:0,unsharp=5:5:0.5,scale=w='trunc($W*$Z/2)*2':h='trunc($H*$Z/2)*2':eval=frame[b];color=c=0xF6F1EB:s=${W}x${H}:r=30:d=4[c];[c][b]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame[d];[d][1:v]overlay=shortest=0:eof_action=pass,format=yuv420p" -t 4 -c:v libx264 -preset slow -crf 17 -movflags +faststart "$O"

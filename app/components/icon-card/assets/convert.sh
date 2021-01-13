# ├── check.png
# ├── check@2x.png
# └── check@3x.png

npx convert-svg-to-png  ./back.svg --filename {name}.png --width 58 --height 86
npx convert-svg-to-png  ./back.svg --filename {name}@2x.png --width 116 --height 172
npx convert-svg-to-png  ./back.svg --filename {name}@3x.png --width 174 --height 258

npx convert-svg-to-png  ./line/deck-2/*.svg --filename {name}.png --width 58 --height 86
npx convert-svg-to-png  ./line/deck-2/*.svg --filename {name}@2x.png --width 116 --height 172
npx convert-svg-to-png  ./line/deck-2/*.svg --filename {name}@3x.png --width 174 --height 258

npx convert-svg-to-png  ./line/deck-3/*.svg --filename {name}.png --width 58 --height 86
npx convert-svg-to-png  ./line/deck-3/*.svg --filename {name}@2x.png --width 116 --height 172
npx convert-svg-to-png  ./line/deck-3/*.svg --filename {name}@3x.png --width 174 --height 258

npx convert-svg-to-png  ./line/deck-4/*.svg --filename {name}.png --width 58 --height 86
npx convert-svg-to-png  ./line/deck-4/*.svg --filename {name}@2x.png --width 116 --height 172
npx convert-svg-to-png  ./line/deck-4/*.svg --filename {name}@3x.png --width 174 --height 258


npx convert-svg-to-png  ./card-back-1.svg --filename {name}.png --width 58 --height 86

npx convert-svg-to-png  ./tab/*.svg --filename {name}.png --width 113 --height 153

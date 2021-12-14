# Run this script from the project root: `source ./assets/resize.sh`

# iPhone resolutions:
#
# - 428 x 926 @ 3x = 1284 x 2778 (12 Pro Max)
# - 390 x 844 @ 3x = 1170 x 2532 (12 Pro)
# - 414 x 896 @ 3x = 1242 x 2688 (11 Pro Max, XS Max)
# - 375 x 812 @ 3x = 1125 x 2436 (11 Pro, X, XS)
# - 414 x 896 @ 2x = 828 x 1792 (11, XR)
# - 414 x 736 @ 3x = 1242 x 2208 / 1.15 = 1080 x 1920 (6+, 6s+, 7+, 8+)
# - 375 x 667 @ 2x = 750 x 1334 (6, 6s, 7, 8)
#

# Android resolutions:
#
# - 375 @3x = 1125 x 2436
# - 360 @3x = 1080 x 2400/2340/2160/1920
# - 375 @2x = 750 x 1624/1334
# - 360 @2x = 720 x 1600/1544/1520/1440/1280
#
# NOTE: Not counting other exotic screen resolutions
#

foreach i ( 2 )
  sharp -i ./assets/tables/table-background-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-${i}.jpg -q 80 resize 510
  sharp -i ./assets/tables/table-background-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-${i}@2x.jpg -q 80 resize 1020
  sharp -i ./assets/tables/table-background-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-${i}@3x.jpg -q 80 resize 1530
end

foreach i ( 2 )
  sharp -i ./assets/tables/table-desk-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-${i}.png resize 428
  sharp -i ./assets/tables/table-desk-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-${i}@2x.png resize 856
  sharp -i ./assets/tables/table-desk-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-${i}@3x.png resize 1284
end

# custom themes
#foreach i ( 2 )
#  sharp -i ./assets/tables/background-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-tourney-${i}.jpg -q 80 resize 510
#  sharp -i ./assets/tables/background-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-tourney-${i}@2x.jpg -q 80 resize 1020
#  sharp -i ./assets/tables/background-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-tourney-${i}@3x.jpg -q 80 resize 1530
#end
#
#foreach i ( 2 )
#  sharp -i ./assets/tables/desk-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-tourney-${i}.png resize 428
#  sharp -i ./assets/tables/desk-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-tourney-${i}@2x.png resize 856
#  sharp -i ./assets/tables/desk-tourney-${i}.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-tourney-${i}@3x.png resize 1284
#end
#
## Final table background
#sharp -i ./assets/tables/table-background-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-final-table.jpg -q 80 resize 510
#sharp -i ./assets/tables/table-background-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-final-table@2x.jpg -q 80 resize 1020
#sharp -i ./assets/tables/table-background-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/backgrounds/background-final-table@3x.jpg -q 80 resize 1530
#
## Final table desk
#sharp -i ./assets/tables/table-desk-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-final-table.png resize 428
#sharp -i ./assets/tables/table-desk-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-final-table@2x.png resize 856
#sharp -i ./assets/tables/table-desk-final-table.png -o ./app/screens/poker-tables/poker-table-view/assets/desks/desk-final-table@3x.png resize 1284

foreach i ( 2 )
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-preview-${i}.jpg -q 80 resize 180 300
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-preview-${i}@2x.jpg -q 80 resize 360 600
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-preview-${i}@3x.jpg -q 80 resize 540 900
end

foreach i ( 2 )
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-thumb-${i}.jpg -q 80 resize 60 100
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-thumb-${i}@2x.jpg -q 80 resize 120 200
  sharp -i ./assets/tables/table-preview-${i}.png -o ./app/screens/poker-tables/poker-modals/poker-modal-theme/assets/table-thumb-${i}@3x.jpg -q 80 resize 180 300
end
#
#foreach i ( 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 )
#  sharp -i ./assets/avatars/avatar-${i}.png -o ./app/components/icon-avatar/assets/avatar-${i}.png -q 80 resize 70 70
#  sharp -i ./assets/avatars/avatar-${i}.png -o ./app/components/icon-avatar/assets/avatar-${i}@2x.png -q 80 resize 140 140
#  sharp -i ./assets/avatars/avatar-${i}.png -o ./app/components/icon-avatar/assets/avatar-${i}@3x.png -q 80 resize 210 210
#end
#
## Generate Splash Screen
##
#npx sharp -i ./assets/splash-screen.png -o ./app/screens/app-starter/assets/splash-screen.jpg -q 80 resize 510
#npx sharp -i ./assets/splash-screen.png -o ./app/screens/app-starter/assets/splash-screen@2x.jpg -q 80 resize 1020
#npx sharp -i ./assets/splash-screen.png -o ./app/screens/app-starter/assets/splash-screen@3x.jpg -q 80 resize 1530
#
#cp ./app/screens/app-starter/assets/splash-screen.jpg ./ios/NewPokerBase/Images.xcassets/SplashNPSSketch.imageset/splash_nps_sketch.png
#cp ./app/screens/app-starter/assets/splash-screen@2x.jpg ./ios/NewPokerBase/Images.xcassets/SplashNPSSketch.imageset/splash_nps_sketch@2x.png
#cp ./app/screens/app-starter/assets/splash-screen@3x.jpg ./ios/NewPokerBase/Images.xcassets/SplashNPSSketch.imageset/splash_nps_sketch@3x.png
#
#npx sharp -i ./assets/splash-screen.png -o ./android/app/src/main/res/mipmap-mdpi/bootsplash_logo.jpg -q 80 resize 510
#npx sharp -i ./assets/splash-screen.png -o ./android/app/src/main/res/mipmap-hdpi/bootsplash_logo.jpg -q 80 resize 1020
#npx sharp -i ./assets/splash-screen.png -o ./android/app/src/main/res/mipmap-xhdpi/bootsplash_logo.jpg -q 80 resize 1530
##npx sharp -i ./assets/splash-screen.png -o ./android/app/src/main/res/mipmap-xxhdpi/bootsplash_logo.png -q 80 resize 1530
##npx sharp -i ./assets/splash-screen.png -o ./android/app/src/main/res/mipmap-xxxhdpi/bootsplash_logo.png -q 80 resize 1530

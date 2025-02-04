import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
export const FeaturedGradientColors = ['#B68E4A', '#FFD599', '#B68E4A']

export const styles = StyleSheet.create({
  EmptyView: {
    width: 100
  },
  Medal: {
    position: 'absolute',
    left: 4,
    top: -4,
    height: 30,
    width: 24,
    resizeMode: 'contain'
  },
  // winner tile : might need scaling.
  Deal: {
    position: 'absolute',
    right: 0,
    top: 0,
    height: 34,
    width: 34,
    resizeMode: 'contain'
  },

  WinnerInfoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  // gold tile styles.
  GoldTileContainer: {
    borderColor: colors.palette.brownFBA,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 96,
    flex: 1,
    height: 138
  },
  GoldenAvatarRing: {
    height: 54,
    width: 54
  },
  GoldenAvatarContainer: {
    height: 54,
    width: 54,
    borderRadius: 27,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  },
  GoldenAvatarImage: {
    width: 48,
    height: 48
  },

  GoldenNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },

  GoldenWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12
  },

  GoldenWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  },

  GoldPrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.brownFBA,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  GoldPrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },

  // silver tile styles.
  SilverTileContainer: {
    borderColor: colors.palette.grey7A7,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 88,
    flex: 1,
    height: 130
  },
  SilverMedal: {
    position: 'absolute'
  },
  SilverAvatarRing: {
    height: 50,
    width: 50
  },
  SilverAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  },
  SilverAvatarImage: {
    width: 44,
    height: 44
  },
  SilverNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  SilverWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 9
  },
  SilverWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  },
  SilverPrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyE9E2,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  SilverPrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },

  //bronze styles
  BronzeTileContainer: {
    borderColor: colors.palette.redBrownAE,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 88,
    flex: 1,
    height: 130
  },
  BronzeMedal: {
    position: 'absolute'
  },
  BronzeAvatarRing: {
    height: 50,
    width: 50
  },
  BronzeAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  },
  BronzeAvatarImage: {
    width: 44,
    height: 44
  },
  BronzeNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  BronzeWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 9
  },
  BronzeWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  },
  BronzePrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.redAE32,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  BronzePrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  }
})

import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const BlindsUpColor = colors.palette.yellow42
const BlindsUpColorNGE = colors.palette.blue007

export const styles = StyleSheet.create({

  Contents: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingTop: 2,
    textAlign: 'center'
  } as TextStyle,

  LateRegTitle: {
    fontSize: 12
  } as TextStyle,

  MyRank: {

  } as TextStyle,

  AmountBB: {
    fontSize: 10,
    color: colors.palette.yellow6D6
  } as TextStyle,

  RemainingPlayersContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 0
  } as ViewStyle,

  Arrow: {
    textAlign: 'center',
    color: BlindsUpColor
  },

  RemainingPlayerText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.blue007
  } as TextStyle,

  ContentValue: {
    fontSize: 18,
    color: BlindsUpColor
  } as TextStyle,

  PrizeText: {
    fontSize: 24,
    fontFamily: fonts.semibold
  } as TextStyle,

  TourneyBreakText: {
    width: 250,
    includeFontPadding: false
  },

  EntrantsContainer: {
    alignItems: 'center',
    flex: 1
  },

  EntrantsContainerFlexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  OuterContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingVertical: 8,
    marginHorizontal: 12,
    borderRadius: 16
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    marginVertical: 6
  } as ViewStyle,

  LateRegContainer: {
    alignItems: 'center',
    flex: 1
  },

  LevelContainer: {
    alignItems: 'center',
    flex: 1
  },

  BlindsContainer: {
    alignItems: 'center',
    flex: 1.2
  },

  BlindsUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BlindsUpText: {
    paddingTop: 0,
    fontSize: 32,
    color: BlindsUpColor,
    fontFamily: fonts.medium
  } as TextStyle,

  BlindsUpTextNGE: {
    paddingTop: 0,
    fontSize: 26,
    color: BlindsUpColorNGE,
    fontFamily: fonts.medium
  } as TextStyle,

  NextLevelContainer: { alignItems: 'center', flex: 1 },

  RankingContainer: { alignItems: 'center', flex: 1 },

  PrizeAmtContainer: { alignItems: 'center', flex: 1.2 },

  CupImage: {
    width: 29,
    height: 34
  },

  CupImagePrize: {
    width: 30,
    height: 30,
    marginRight: 6,
    marginTop: 2,
    opacity: 1
  } as ImageStyle,

  CupImageNextPrize: {
    width: 28,
    height: 28,
    marginTop: 2,
    opacity: 1
  } as ImageStyle,

  Separator: {
    height: 10
    // backgroundColor: colors.modalBackgroundColor,
  },

  InnerHeader: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.noteTextColor
  } as TextStyle,

  InnerHeaderRank: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.blue2A,
    paddingTop: 2,
    textAlign: 'center'
  } as TextStyle,

  LateRegButton: {
    backgroundColor: colors.palette.green4E,
    paddingHorizontal: 10,
    height: 25,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center'
  },

  TitleLabel: {
    marginTop: 10,
    paddingBottom: 10,
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center'
  },

  PD0: {
    paddingTop: 0
  },

  FS11: {
    fontSize: 10
  },

  Container: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  TourneyNameHeader: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingTop: Device.insetTop
  } as ViewStyle
})

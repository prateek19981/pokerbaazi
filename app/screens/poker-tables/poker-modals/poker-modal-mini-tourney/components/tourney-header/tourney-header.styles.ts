import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Flex: {
    flex: 1
  },
  Arrow: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  },

  Contents: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingTop: 8,
    textAlign: 'center',
  },

  RemainingPlayersContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  } as ViewStyle,

  RemainingPlayerText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue2A,
  } as TextStyle,

  ContentValue: {
    fontSize: 18,
    color: colors.palette.yellow42,
  },

  touneyBreakText: {
    width: 250,
    includeFontPadding: false,
  },

  ContentContainer: {
    flex: 1,
  },

  ContentHeader: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    // opacity: 0.6,
    // backgroundColor: colors.palette.black11,
  },

  ContentFirstRowContainer: {
    flex: 5,
  },

  ContentFirstRowBiggerContainer: {
    flex: 8,
  },

  EntrantsContainer: {
    alignItems: 'center',
    flex: 1,
  },

  EntrantsContainerFlexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  InnerContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.black10
  },

  TourneyBreakRowContainer: {
    flex: 1.3
  },

  InnerLevel: {
    paddingTop: 12,
  },

  LateRegContainer: {
    alignItems: 'center',
    flex: 1,
  },

  LevelContainer: {
    alignItems: 'center',
    flex: 1,
  },

  BlindsContainer: {
    alignItems: 'center',
    flex: 1.2,
  },

  BountyContainer: {
    flex: 0.1,
    paddingBottom: 16,
    backgroundColor: colors.palette.black11,
  },

  BlindsUpContainer: { flexDirection: 'row', alignItems: 'center' },

  BlindsUpText: { fontSize: 32, lineHeight: 30 },
  BlindsUpMinuteText: { fontSize: 20, lineHeight: 24 },

  NextLevelContainer: { alignItems: 'center', flex: 1 },

  MiddleRowContainer: {
    paddingTop: 12,
    flex: 1.5,
    justifyContent: 'center',
  },

  RankingContainer: { alignItems: 'center', flex: 1 },

  PrizeAmtContainer: { alignItems: 'center', flex: 1.2, paddingTop: 5 },

  CupImage: {
    width: 29,
    height: 34,
  },

  CupImagePrize: {
    width: 36,
    height: 36,
    marginRight: 6,
    marginTop: 2,
    opacity: 0.8,
  } as ImageStyle,

  Separator: {
    height: 8,
    backgroundColor: colors.palette.black2EE6,
  },

  PD8: {
    paddingTop: 8,
    paddingBottom: 8,
  },

  InnerHeader: {
    fontSize: 13,
    fontFamily: fonts.regular,
    opacity: 0.55,
    color: colors.palette.white,
  },

  LateRegButton: {
    backgroundColor: colors.palette.green4E,
    width: 105,
    height: 25,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  TitleLabel: {
    marginTop: 10,
    paddingBottom: 10,
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },

  PD0: {
    paddingTop: 0,
  },

  FS11: {
    fontSize: 10,
  },

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black28,
  } as ViewStyle,

  BiggerContainer: {
    flex: 1.2,
  } as ViewStyle,

  TourneyNameHeader: {
    backgroundColor: colors.palette.black11,
    paddingTop: Device.insetTop,
  } as ViewStyle,
})

import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create(Device.windowHeight === 667 ? {
  Arrow: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    // paddingTop: 9,
    textAlign: 'center',
  },
  Contents: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingTop: 2,
    textAlign: 'center',
  },
  ContentValue: {
    fontSize: 15,
    color: colors.palette.yellow42,
  },
  ContentContainer: {
    // marginVertical: 16,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.8,
    // paddingBottom: 8
  },
  ContentHeader: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.6,
    backgroundColor: colors.palette.black11,
  },
  ContentFirstRowContainer: {
    paddingBottom: 10,
  },
  EntrantsContainer: {
    alignItems: 'center',
    flex: 1,
  },
  InnerContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    // justifyContent: 'center',
    // backgroundColor: colors.palette.black11,
    // opacity: 0.5,
  },
  InnerLevel: {
    paddingTop: 12,
  },
  LateRegContainer: {
    alignItems: 'center',
    flex: 1.2,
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
    paddingBottom: 16,
    backgroundColor: colors.palette.black11,
  },
  BlindsUpContainer: { flexDirection: 'row', alignItems: 'center' },
  BlindsUpText: { fontSize: 15, lineHeight: 22 },
  NextLevelContainer: { alignItems: 'center', flex: 1 },
  MiddleRowContainer: { paddingTop: 12 },
  RankingContainer: { alignItems: 'center', flex: 1 },
  PrizeAmtContainer: { alignItems: 'center', flex: 1 },
  Separator: {
    height: 8,
    backgroundColor: colors.palette.black11,
  },
  PD8: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  InnerHeader: {
    fontSize: 10,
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
    fontSize: 11,
  },
  Container: {
    marginBottom: -10
    // flex: 1,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.3,
  } as ViewStyle,
} : {
  Arrow: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    // paddingTop: 9,
    textAlign: 'center',
  },
  Contents: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingTop: 9,
    textAlign: 'center',
  },
  ContentValue: {
    fontSize: 24,
    color: colors.palette.yellow42,
  },
  ContentContainer: {
    // marginVertical: 16,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.8,
    // paddingBottom: 8
  },
  ContentHeader: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.6,
    backgroundColor: colors.palette.black11,
  },
  ContentFirstRowContainer: {
    paddingBottom: 16,
  },
  EntrantsContainer: {
    alignItems: 'center',
    flex: 1,
  },
  InnerContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    // justifyContent: 'center',
    // backgroundColor: colors.palette.black11,
    // opacity: 0.5,
  },
  InnerLevel: {
    paddingTop: 12,
  },
  LateRegContainer: {
    alignItems: 'center',
    flex: 1.2,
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
    paddingBottom: 16,
    backgroundColor: colors.palette.black11,
  },
  BlindsUpContainer: { flexDirection: 'row', alignItems: 'center' },
  BlindsUpText: { fontSize: 32, lineHeight: 30 },
  NextLevelContainer: { alignItems: 'center', flex: 1 },
  MiddleRowContainer: { paddingTop: 12 },
  RankingContainer: { alignItems: 'center', flex: 1 },
  PrizeAmtContainer: { alignItems: 'center', flex: 1.2 },
  Separator: {
    height: 8,
    backgroundColor: colors.palette.black11,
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
    fontSize: 11,
  },
  Container: {
    // flex: 1,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.3,
  } as ViewStyle,
})

import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Arrow: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    // paddingTop: 9,
    textAlign: 'center',
  },
  Contents: {
    fontSize: Device.screenHeight * 0.014,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingTop: Device.screenHeight * 0.01,
    textAlign: 'center',
  },
  ContentValue: {
    fontSize: Device.screenHeight * 0.024,
    color: colors.palette.yellow42,
  },
  ContentContainer: {
    height: Device.screenHeight,
  },
  ContentHeader: {
    position: 'absolute',
    height: Device.screenHeight * 0.35,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.6,
    backgroundColor: colors.palette.black11,
  },
  ContentFirstRowContainer: {
    paddingBottom: Device.screenHeight * 0.01,
  },
  EntrantsContainer: {
    alignItems: 'center',
    flex: 1,
  },
  InnerContainer: {
    paddingTop: Device.screenHeight * 0.008,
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
  BlindsUpText: { fontSize: Device.screenHeight * 0.032, lineHeight: Device.screenHeight * 0.030 },
  NextLevelContainer: { alignItems: 'center', flex: 1 },
  MiddleRowContainer: { paddingTop: Device.screenHeight * 0.010 },
  RankingContainer: { alignItems: 'center', flex: 1 },
  PrizeAmtContainer: { alignItems: 'center', flex: 1.2 },
  Separator: {
    backgroundColor: colors.palette.black11,
  },
  PD8: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  InnerHeader: {
    fontSize: Device.screenHeight * 0.014,
    fontFamily: fonts.regular,
    opacity: 0.55,
    color: colors.palette.white,
  },
  LateRegButton: {
    backgroundColor: colors.palette.green4E,
    width: Device.screenWidth * 1.05,
    height: Device.screenWidth * 0.25,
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
    height: Device.screenHeight * 0.35,
    // flex: 1,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.3,
  } as ViewStyle,
})

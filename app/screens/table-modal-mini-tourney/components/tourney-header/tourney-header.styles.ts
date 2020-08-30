import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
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
  ContentValue: {
    fontSize: 18,
    color: colors.palette.yellow42,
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
    opacity: 0.6,
    backgroundColor: colors.palette.black11,
  },
  ContentFirstRowContainer: {
    flex: 5,
    // paddingBottom: 16,
  },
  EntrantsContainer: {
    alignItems: 'center',
    flex: 1,
  },
  InnerContainer: {
    // paddingTop: 20,
    flex: 1,
    flexDirection: 'row',
    // justifyContent: 'center',
    // backgroundColor: colors.palette.black11,
    // opacity: 0.5,
  },
  InnerLevel: {
    paddingTop: 12,
  },
  LateRegContainer: {
    // paddingTop: 2,
    alignItems: 'center',
    // alignSelf: 'baseline',
    // justifyContent: 'center',
    flex: 1,
    // backgroundColor:'red',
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
  NextLevelContainer: { alignItems: 'center', flex: 1 },
  MiddleRowContainer: {
    paddingTop: 12,
    // backgroundColor: 'blue',
    flex: 1.5,
    justifyContent: 'center',
  },
  RankingContainer: { alignItems: 'center', flex: 1 },
  PrizeAmtContainer: { alignItems: 'center', flex: 1.2, paddingTop: 5 },
  Separator: {
    height: 0,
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
    flex: 0.8,
    // backgroundColor: 'red'
  } as ViewStyle,
})

import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  RankLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  TableLabel: {
    flex: 0.08,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableLabelHitSlop: {
    top: 10,
    left: 10,
    bottom: 10,
    right: 10,
  },

  TableImageStyle: {
    width: 30,
    height: 15,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  IconBack: {
    height: 12,
    width: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  HighlightText: {
    color: colors.palette.yellow85
  } as TextStyle,

  BountyLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  UsernameLabel: {
    flex: 0.47,
    fontSize: 12,
    paddingLeft: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  UsernameLabelMoreFlex: {
    flex: 0.57,
  } as TextStyle,

  UsernameLabelLessFlex: {
    flex: 0.5,
  } as TextStyle,

  WalletLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  BustedLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.redE85,
    textAlign: 'center',
  } as TextStyle,

  PrizeLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  PrizeLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.30,
  } as ViewStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,

  SubContainerDisabled: {
    opacity: 0.6
  } as ViewStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  Badge: {
    position: 'absolute',
    width: 4,
    height: 36,
    top: 2,
    left: 0,
    backgroundColor: colors.palette.green11B,
  } as ViewStyle,

  BustedBadge: {
    backgroundColor: colors.palette.redE85,
  } as ViewStyle,
})

import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  FlatListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ShadowContainer: {
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0,
  } as ViewStyle,

  Container: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    borderColor: colors.palette.white0E9,
    width: Device.screenWidth - 32,
    marginBottom: 16,
    borderRadius: 22,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  EligibleCoinsContainer: {
    flexDirection: 'row',
    borderTopLeftRadius: 22,
    borderBottomRightRadius: 6,
    backgroundColor: colors.palette.blueF4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center'
  } as ViewStyle,

  CoinsImage: {
    height: 12,
    width: 12,
    marginRight: 8
  } as ImageStyle,

  EligibleCoinsText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey373
  } as TextStyle,

  ExpiredInContainer: {
    borderTopEndRadius: 8,
    alignSelf: 'flex-end',
    right: -6,
  } as ViewStyle,

  ExpiredInTextContainer: {
    borderTopEndRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.redD5,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 1
  } as ViewStyle,

  ExpiredInText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey373
  } as TextStyle,

  ExpiredInValueText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.redD5
  } as TextStyle,

  RibbonBackground: {
    position: 'absolute',
    overflow: 'hidden',
    width: 5,
    bottom: -5,
    right: 0,
    zIndex: 0
  } as ViewStyle,

  RibbonView: {
    backgroundColor: colors.palette.redD5,
    right: 0,
    height: 10,
    width: 10,
    transform: [
      { translateX: -8 },
      { rotate: '45deg' },
    ],
  } as ViewStyle,

  TargetsContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as TextStyle,

  TargetImage: {
    height: 72,
    width: 72,
    marginLeft: 5,
  } as ImageStyle,

  TargetsListContainer: {
    marginTop: 10,
    marginLeft: 10,
    flex: 1,
    marginRight: 20
  } as ViewStyle,

  TargetHeaderText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.black,
  } as TextStyle,

  TargetViewContainer: {
    borderColor: colors.palette.yellow0A,
    backgroundColor: colors.palette.purple512,
    paddingVertical: 5,
    borderWidth: 0,
    marginLeft: 0
  } as ViewStyle,

  TargetItemImage: {
    height: 16,
    width: 22,
  } as ImageStyle,

  TargetText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    textTransform: 'capitalize'
  } as TextStyle,

  ProgressContainer: {
    backgroundColor: colors.palette.blueF4,
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 20
  } as ViewStyle,

  FooterStyle: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Stars: {
    marginEnd: 10,
  } as ViewStyle,

  MoreCoinsImage: {
    width: 12,
    height: 12,
  } as ImageStyle,

  MoreCoinsText: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.palette.orange,
  } as TextStyle,

  EarnText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black,
  } as TextStyle,

  StarsReverse: {
    marginStart: 10,
    transform: [{ scaleX: -1 }]
  } as ViewStyle,

})

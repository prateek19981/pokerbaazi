import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
  } as ViewStyle,

  PlaceholderGameTypeBadge: {
    width: 75,
    height: 20,
    minWidth: 64,
    position: 'absolute',
    top: -9,
    left: 16,
    borderRadius: 2,
  } as ViewStyle,

  GameTypeBadgeBack: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    position: 'absolute',
    top: 2,
    left: 28,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  CardView: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    paddingVertical: 4
  } as ViewStyle,

  FTDText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 23,
  } as TextStyle,

  AnimationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 16,
    // marginVertical: 20,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  TopContent: {
    flex: 1,
  } as ViewStyle,

  MiddleContent: {
    flex: 1,
  } as ViewStyle,

  BottomContent: {
    width: 80,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20,
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 8,
    left: 0,
    opacity: 0.9,
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.palette.black27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
  } as TextStyle,

  AnimatedDetailsBox: {
    height: 64,
    width: Device.horizontalScale(80),
    borderWidth: 0.5,
    borderRadius: 4,
    borderColor: colors.palette.greyCC,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FTDInfoText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15
  } as TextStyle,

  MB10: {
    marginBottom: 5
  },

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  MoneyEarned: {
    marginRight: 5,
    height: 16,
    width: 16,
  } as ImageStyle,

})

import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FlatListContentContainer: {
    flexGrow: 1,
    marginBottom: 10,
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  FistItemRowContent: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'center',
    marginRight: 30,
    // marginLeft: 30,
    marginLeft: 10,
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    flex: 0.5,
    marginRight: 30,
    // marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  FourthItemRowContent: {
    minWidth: '20%',
    alignItems: 'center',
    paddingEnd: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    overflow: 'hidden'
  },

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimary: {
    fontSize: 14,
    color: colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryLevel: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  CardContainer: {
    flex: 1,
    height: 56,
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginBottom: 12,
    marginHorizontal: 20
  } as ViewStyle,

  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
})

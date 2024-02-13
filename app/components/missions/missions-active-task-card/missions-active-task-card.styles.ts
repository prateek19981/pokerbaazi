import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.palette.red242,
    borderRadius: 12,
    justifyContent: 'space-between',
    overflow: 'hidden',
    marginVertical: 5,
  } as ViewStyle,

  CardHeader: {
    backgroundColor: colors.palette.grey222,
    height: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 16,
  } as ViewStyle,

  TnCText: {
    fontSize: 10,
    color: colors.palette.greyF2,
    textDecorationLine: 'underline',
  } as TextStyle,

  EndsIn: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  HighlightedText: {
    color: colors.palette.redF27,
  } as TextStyle,

  CardMiddle: {
    paddingHorizontal: 16,
    marginVertical: 16,
  } as ViewStyle,

  TaskTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.2,
    color: colors.palette.white,
  } as TextStyle,

  CardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'center',
    height: 70,
  } as ViewStyle,

  CoinRupeeLottie: {
    height: 54,
    width: 54,
    marginRight: 10,
  } as ViewStyle,

  EarnText: {
    fontSize: 14,
    color: colors.palette.white,
    textTransform: 'capitalize'
  } as TextStyle,

  ToolTipIcon: {
    marginTop: Device.isAndroid ? 4 : 0,
  } as ViewStyle,

  Money: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.orange,
  } as TextStyle,

  MoneySmall: {
    fontSize: 16,
  } as TextStyle,

  Button: {
    height: 32,
    backgroundColor: colors.palette.lightblue,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    width: 105,
  } as ViewStyle,

  ButtonText: {
    fontSize: 16,
    color: colors.palette.white,
  } as TextStyle,

  ProgressContainer: {
    marginVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  InfoIcon: {
    paddingTop: 10,
  } as ViewStyle,

  Hands: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  ProgressBar: {
    marginRight: 25,
    flex: 1,
  } as ViewStyle,

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderWidth: 1,
    borderColor: colors.palette.blueA62,
  } as ViewStyle,

  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  } as ViewStyle,

  ToolTipContent: {
    fontSize: 10,
    color: colors.palette.white,
    letterSpacing: 0.4,
  } as TextStyle,

  InnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Device.isAndroid ? 0 : 5,
  } as ViewStyle,

  Shimmer: {
    height: 20,
    width: 150,
    borderRadius: 100,
  } as ViewStyle,
})

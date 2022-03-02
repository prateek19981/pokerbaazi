import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  FaqButtonContainer: {
    marginVertical: 34,
    flexDirection: 'row',
    marginHorizontal: 30
  } as ViewStyle,

  Button: {
    height: 35,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.blue67
  } as TextStyle,

  LeftSpace: {
    marginLeft: 12
  } as ViewStyle
})

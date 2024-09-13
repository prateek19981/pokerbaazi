import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  LoaderLottie: {
    width: 70,
    height: 70
  } as ViewStyle,

  LoadingText: {
    marginHorizontal: 16,
    textAlign: 'center',
    marginTop: 10,
    fontSize: 16,
    lineHeight: 25,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyA6A : colors.palette.grey64
  } as TextStyle
})

import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  ToolTipIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
    marginTop: 2
  },
  EmptyListText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    letterSpacing: -0.304,
    marginTop: 16,
    justifyContent: 'center'
  } as TextStyle,

  EmptyListContactUsText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    letterSpacing: -0.304,
    textAlign: 'center'
  } as TextStyle,

  BackToHomeButton: {
    width: Device.screenWidth - 32,
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: colors.palette.blue04,
    bottom: 16 | Device.insetBottom
  } as ViewStyle,

  EmptyListContainer: {
    flexGrow: 1,
    paddingBottom: 0
  } as ViewStyle,

  EmptyListImage: {
    width: 167,
    height: 120,
    marginVertical: 0
  } as ImageStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BottomPaddingFooter: {
    marginBottom: 58
  } as ViewStyle,

  NoBottomPaddingFooter: {
    marginBottom: 0
  } as ViewStyle,

  LoadContainer: { flexGrow: 1, height: Device.screenHeight } as ViewStyle
})

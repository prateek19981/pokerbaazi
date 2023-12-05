import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const BAR_HEIGHT = 44
export const FOOTER_HEIGHT = Device.isIOS ? 44 : 58
export const INSET_BOTTOM = Device.isIOS ? Device.insetBottom : 0

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: 0,
    flex: 1,
    bottom: FOOTER_HEIGHT + INSET_BOTTOM,
    paddingBottom: 0,
    width: Device.screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.red56,
  } as ViewStyle,

  InnerContainer: {
    width: '100%',
    height: BAR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  LottieTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  NoConnectionImage: {
    height: 22,
    width: 22,
    marginTop: 0,
  } as ViewStyle,

  BlockerMessage: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginLeft: 10,
  } as TextStyle,

  ActivityIndicator: {
    marginLeft: 10,
  }

})

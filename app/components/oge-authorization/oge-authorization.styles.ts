import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const BAR_HEIGHT = 44
const INSET_BOTTOM = Device.isIOS ? Device.insetBottom : 0

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.red56,
    height: BAR_HEIGHT + INSET_BOTTOM,
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingBottom: INSET_BOTTOM
  } as ViewStyle,

  LottieTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  NoConnectionImage: {
    height: 22,
    width: 22,
    marginTop: 0
  } as ImageStyle,

  BlockerMessage: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginHorizontal: 10
  } as TextStyle,

  ActivityIndicator: {
    marginLeft: 10
  },

  ButtonContainerSecondary: {
    height: 30,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.white,
    borderWidth: 1,
    flexDirection: 'row',
    width: 60
  } as ViewStyle,

  ButtonText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle

})

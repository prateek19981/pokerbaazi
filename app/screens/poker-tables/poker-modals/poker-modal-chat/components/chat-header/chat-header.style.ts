import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { MODAL_WIDTH } from '../../../constants.ts'

export const styles = StyleSheet.create({
  HeaderStyle: {
    position: 'absolute',
    width: MODAL_WIDTH,
    top: 0,
    right: 0,
    paddingTop: Device.statusBarHeight,
    height: 40 + Device.statusBarHeight,
    paddingBottom: 10,
    paddingHorizontal: 10,
    paddingRight: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderStyleAndroid: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
  } as ViewStyle,

  BlurView: {
    position: 'absolute',
    width: MODAL_WIDTH,
    paddingTop: Device.statusBarHeight,
    height: 40 + Device.statusBarHeight,
  } as ViewStyle,

  TipContainer: {
    width: MODAL_WIDTH - 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TipImage: {
    width: 30,
    height: 30,
  },

  TipTextStyle: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 11,
  } as TextStyle,

  ChatActionIcon: {

  } as ViewStyle,
})

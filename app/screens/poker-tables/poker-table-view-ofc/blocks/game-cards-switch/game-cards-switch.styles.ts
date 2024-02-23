import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const HEIGHT = 26 * Device.tableScale
const WIDTH = 68 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 6 * Device.tableScale,
    overflow: 'hidden',
    position: 'absolute',
    top: Device.screenHeight / 2 + (148 * Device.tableScale),
    left: 8 * Device.tableScale,
    backgroundColor: colors.palette.black25,
    justifyContent: 'space-evenly',
    borderWidth: Device.tableScale,
    borderColor: colors.palette.black15,
  } as ViewStyle,

  Box: {
    flexDirection: 'row',
    height: HEIGHT,
    width: WIDTH,
    alignItems: 'center',
    paddingHorizontal: 6 * Device.tableScale,
    justifyContent: 'center',
    overflow: 'hidden',
  } as ViewStyle,

  SelectedBox: {
    backgroundColor: colors.palette.white20,
    borderRadius: 5 * Device.tableScale
  } as ViewStyle,

  Text: {
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  SwitchText: {
    width: 20 * Device.tableScale,
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginRight: 6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  SwitchTextSuit: {
    width: 20 * Device.tableScale,
    fontSize: 14 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    marginRight: 6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,
})

import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const MARGIN_TOP_RATIO = 0.52
const CONTAINER_WIDTH = Device.tableWidth * 0.6
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = Device.tableShift + Device.tableHeight - Device.tableHeight * MARGIN_TOP_RATIO
const ICON_SIZE = 16 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    top: CONTAINER_MARGIN_TOP,
    width: CONTAINER_WIDTH
  } as ViewStyle,

  HeaderTextContainer: {
    flexDirection: 'row',
    paddingVertical: 4 * Device.tableScale,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  HeaderIcon: {
    height: ICON_SIZE,
    width: ICON_SIZE,
    marginRight: 8 * Device.tableScale
  } as ImageStyle,

  CrossTouchable: {
    position: 'absolute',
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CrossIcon: {
    backgroundColor: colors.palette.redCCC,
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20 * Device.tableScale
  } as ViewStyle
})

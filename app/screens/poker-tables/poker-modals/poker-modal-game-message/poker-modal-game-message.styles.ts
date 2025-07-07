import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

const MARGIN_TOP_RATIO = 0.4
const MARGIN_TOP_RATIO_CLOSED = 0.62
const CONTAINER_WIDTH = Device.tableWidth * 0.6
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO)
const CONTAINER_MARGIN_TOP_CLOSED = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO_CLOSED)

const CLOSED_ASPECT_RATIO = 734 / 275
const CLOSED_HEIGHT = 70 * Device.tableScale
const CLOSED_WIDTH = CLOSED_HEIGHT * CLOSED_ASPECT_RATIO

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

  ClosedContainer: {
    top: CONTAINER_MARGIN_TOP_CLOSED
  } as ViewStyle,

  TableClosedImage: {
    width: CLOSED_WIDTH,
    height: CLOSED_HEIGHT
  } as ImageStyle

})

import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

const CONTAINER_WIDTH = Device.tableWidth * 0.7
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = Device.tableHeight / 2

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    top: CONTAINER_MARGIN_TOP,
    width: CONTAINER_WIDTH,
  } as ViewStyle,

})

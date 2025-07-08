import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

const MARGIN_TOP_RATIO = 0.52
const MARGIN_TOP_RATIO_DEAL_IN_PROGRESS = 0.645
const CONTAINER_WIDTH = Device.tableWidth * 0.6
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO)
const CONTAINER_MARGIN_TOP_DEAL_IN_PROGRESS = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO_DEAL_IN_PROGRESS)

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

  ContainerDealInProgress: {
    top: CONTAINER_MARGIN_TOP_DEAL_IN_PROGRESS
  } as ViewStyle

})

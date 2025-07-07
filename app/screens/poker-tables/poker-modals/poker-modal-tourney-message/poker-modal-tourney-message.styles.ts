import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@theme'

const MARGIN_TOP_RATIO = 0.5
const MARGIN_TOP_RATIO_DEAL_IN_PROGRESS = 0.72
const MARGIN_TOP_RATIO_FINISHED = 0.34
const CONTAINER_WIDTH = Device.tableWidth * 0.6
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO)
const CONTAINER_MARGIN_TOP_DEAL_IN_PROGRESS = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO_DEAL_IN_PROGRESS)
const CONTAINER_MARGIN_TOP_FINISHED = (Device.tableShift + Device.tableHeight) - (Device.tableHeight * MARGIN_TOP_RATIO_FINISHED)

const FINISHED_ASPECT_RATIO = 900 / 356
const FINISHED_HEIGHT = 94 * Device.tableScale
const FINISHED_WIDTH = FINISHED_HEIGHT * FINISHED_ASPECT_RATIO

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

  ContainerFinished: {
    top: CONTAINER_MARGIN_TOP_FINISHED
  } as ViewStyle,

  ContainerDealInProgress: {
    top: CONTAINER_MARGIN_TOP_DEAL_IN_PROGRESS
  } as ViewStyle,

  TourneyFinishedImage: {
    top: -FINISHED_HEIGHT,
    position: 'absolute',
    width: FINISHED_WIDTH,
    height: FINISHED_HEIGHT
  } as ImageStyle,

  commonModalPrimaryButton: {
    width: '45%'
  } as ViewStyle,

  commonModalSecondaryButton: {
    width: '45%',
    backgroundColor: colors.palette.green0F
  } as ViewStyle

})

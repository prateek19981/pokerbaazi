import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const LOTTIE_RATIO = 0.15
const MARGIN_TOP_RATIO = 0.38
const LOTTIE_SIZE = Device.tableHeight * LOTTIE_RATIO
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - LOTTIE_SIZE) / 2
const CONTAINER_MARGIN_TOP = Device.tableShift + (Device.tableHeight * MARGIN_TOP_RATIO)

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'column',
    display: 'none',
    alignContent: 'center',
    justifyContent: "center",
    alignItems: 'center',
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
    position: 'relative',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    marginTop: CONTAINER_MARGIN_TOP
  } as ViewStyle,

  FindingLottie: {
    height: LOTTIE_SIZE,
    width: LOTTIE_SIZE,
  },
})

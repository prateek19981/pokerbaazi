import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const HEIGHT = 26 * Device.tableScale
const WIDTH = HEIGHT * (248 / 112)

const CONTAINER_MARGIN_TOP = (Device.tableShift + Device.tableHeight) - 44

export const styles = StyleSheet.create({

  ButtonDeal: {
    position: 'absolute',
    top: CONTAINER_MARGIN_TOP,
    left: Device.tableShiftHorizontal + (6 * Device.tableScale) + 44 + (4 * Device.tableScale),
    zIndex: Z_INDEX_MODALS.DEAL_ACTION,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonDealImage: {
    width: WIDTH,
    height: HEIGHT
  } as ImageStyle
})

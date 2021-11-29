import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const barWidth = 18 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    flexDirection: 'column-reverse',
    display: 'none',
    top: Device.tableHeight / 2 + 290 * Device.tableScale,
    position: 'relative',
    left: 2 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    top: Device.tableHeight / 2 + 36 * Device.tableScale,
    position: 'relative',
    left: 24 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: 304 * Device.tableScale,
    width: 172 * Device.tableScale,
    backgroundColor: colors.palette.black1C,
    paddingVertical: Device.tableScale,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30,
  } as ViewStyle,

  Bars: {
    width: barWidth,
    height: 4,
    borderRadius: 4,
    marginBottom: 1,
    backgroundColor: colors.palette.grey557
  } as ViewStyle,

  Overlay: {
    position: 'relative',
    zIndex: 11,
    display: 'none',
    height: Device.screenHeight,
    width: Device.screenWidth,
  } as ViewStyle,

  Selection: {
    display: 'none',
    position: 'relative',
    left: 24 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.HAND_STRENGTH_METER,
    height: 30 * Device.tableScale,
    width: 172 * Device.tableScale,
    backgroundColor: colors.transparent,
    paddingVertical: Device.tableScale,
    borderWidth: Device.tableScale,
    borderColor: colors.palette.orange59,
    borderRadius: 4 * Device.tableScale,
    elevation: 30,
  } as ViewStyle,

})

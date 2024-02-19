import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'
import { Device } from '@baazi-games/rn-utils-device'

const MARGIN_TOP_RATIO = 0.54
const CONTAINER_WIDTH = 240 * Device.tableScale
const CONTAINER_HEIGHT = 40 * Device.tableScale
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = Device.tableShift + (Device.tableHeight * MARGIN_TOP_RATIO)

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    marginTop: CONTAINER_MARGIN_TOP,
    width: CONTAINER_WIDTH,
    height: CONTAINER_HEIGHT,
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
  } as ViewStyle,

  FindingText: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.blueBED,
    marginHorizontal: 10 * Device.tableScale,
  } as TextStyle

})

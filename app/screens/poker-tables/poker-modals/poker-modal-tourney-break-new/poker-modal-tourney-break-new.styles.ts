import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const MARGIN_TOP_RATIO = 0.65
const CONTAINER_WIDTH = Device.tableWidth * 0.7
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = Device.tableShift + Device.tableHeight - Device.tableHeight * MARGIN_TOP_RATIO

export const styles = StyleSheet.create({
  Container: {
    zIndex: Z_INDEX_MODALS.TOURNEY_BREAK,
    position: 'absolute',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    top: CONTAINER_MARGIN_TOP,
    width: CONTAINER_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 6 * Device.tableScale,
    paddingBottom: 12 * Device.tableScale
  } as ViewStyle,

  BreakLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10 * Device.tableScale
  } as ViewStyle,

  BreakLabel: {
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    marginTop: 4 * Device.tableScale,
    textAlign: 'center',
    marginLeft: 5 * Device.tableScale
  } as TextStyle,

  DigitContainerStyle: {
    height: 40 * Device.tableScale,
    width: 28 * Device.tableScale,
    borderRadius: 4 * Device.tableScale
  } as ViewStyle,

  DigitTextStyle: {
    fontSize: 26 * Device.tableScale
  } as TextStyle,

  ColonContainer: {
    marginHorizontal: 2 * Device.tableScale
  } as ViewStyle,

  ColonText: {
    fontSize: 26 * Device.tableScale
  } as TextStyle
})

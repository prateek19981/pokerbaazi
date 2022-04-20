import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const BLOCK_WIDTH = Device.screenWidth > 300 ? 300 : Device.screenWidth
const BLOCK_LEFT = (Device.screenWidth - BLOCK_WIDTH) / 2
const BLOCK_HEIGHT = 200
const BLOCK_TOP = (Device.screenHeight - BLOCK_HEIGHT) / 2

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'column',
    display: 'none',
    alignContent: 'center',
    justifyContent: "center",
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
    borderRadius: 16,
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
    height: BLOCK_HEIGHT,
    width: BLOCK_WIDTH,
    left: BLOCK_LEFT,
    position: 'relative',
    top: BLOCK_TOP,
  } as ViewStyle,

  FindingLottie: { height: 125, width: 125, marginBottom: 15 },

  ZoomLogoView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ZoomLogo: {
    width: 46,
    height: 30,
    marginRight: 6,
  } as ImageStyle,

  Heading: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 14 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  SubHeading: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 12 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  WaitingTextStyle: {
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    color: colors.palette.greyCC,
    opacity: 0
  },
  HandIdTextStyle: {
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    color: colors.palette.white,
  }
})

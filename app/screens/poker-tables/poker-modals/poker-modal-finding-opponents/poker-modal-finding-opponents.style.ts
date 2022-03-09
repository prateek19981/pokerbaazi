import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'column',
    display: 'none',
    alignContent: 'center',
    justifyContent: "center",
    alignItems: 'center',
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
    height: Device.tableHeight / 2,
    width: Device.tableWidth,
    position: 'relative',
    top: Device.tableHeight / 3
  } as ViewStyle,

  FindingLottie: { height: 50, width: 50, marginBottom: 15 },

  Heading: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 14 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  SubHeading: {
    marginTop: 5,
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

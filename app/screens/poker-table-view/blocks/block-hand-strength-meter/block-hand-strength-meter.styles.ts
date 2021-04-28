import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const barWidth = 18 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    display: 'none',
    top: Device.tableHeight / 2 + 190 * Device.tableScale,
    position: 'relative',
    left: 2 * Device.tableScale,
    zIndex: 12
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    top: Device.tableHeight / 2 - 98 * Device.tableScale,
    position: 'relative',
    left: 24 * Device.tableScale,
    zIndex: 12,
    // height: 283.16 * Device.tableScale,
    width: 172 * Device.tableScale,
    backgroundColor: colors.palette.black1C,
    paddingVertical: Device.tableScale,
    // Need to set elevation here,
    // because we have set elevation in block-open-cards and that will cause zIndex to misbehave on android. And modal will open under the table cards.
    elevation: 30
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: Device.tableScale,
    borderColor: colors.palette.black1C,
    borderRadius: 4 * Device.tableScale,
  } as ViewStyle,

  Bars: {
    width: barWidth,
    height: Device.isIOS ? 4 : 3 * Device.tableScale,
    borderRadius: Device.isIOS ? 2 : 4 * Device.tableScale,
    marginBottom: Device.isIOS ? 1 : Device.tableScale,
    backgroundColor: colors.palette.grey557
  } as ViewStyle,

  Card: {
    height: 29.5 * Device.tableScale,
    width: 20 * Device.tableScale,
    marginRight: Device.tableScale,
    marginVertical: 0.5 * Device.tableScale,
  } as ViewStyle,

  Rank: {
    fontSize: 9 * Device.tableScale,
    color: colors.palette.whiteFF,
    marginLeft: 2 * Device.tableScale
  } as TextStyle,

  Overlay: {
    position: 'relative',
    zIndex: 11,
    display: 'none',
    // backgroundColor: colors.palette.whiteFF,
    height: Device.screenHeight,
    width: Device.screenWidth,
  } as ViewStyle,

})

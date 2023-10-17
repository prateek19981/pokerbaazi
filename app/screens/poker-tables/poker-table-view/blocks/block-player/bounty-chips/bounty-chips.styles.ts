import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const BOUNTY_CHIP_WIDTH = 54 * Device.tableScale
export const BOUNTY_CHIP_HEIGHT = 16 * Device.tableScale
export const BOUNTY_IMAGE_SIZE = BOUNTY_CHIP_HEIGHT * 0.6
export const BOUNTY_MARGIN_LEFT = 4 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    width: BOUNTY_CHIP_WIDTH,
    height: BOUNTY_CHIP_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BOUNTY_CHIP_HEIGHT / 2,
    top: -4 * Device.tableScale,
    borderWidth: 0.5 * Device.tableScale,
    borderColor: colors.palette.grey70,

  } as ViewStyle,

  Text: {
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    paddingVertical: 0,
    marginLeft: BOUNTY_IMAGE_SIZE + BOUNTY_MARGIN_LEFT,
    flex: 1,
    color: colors.palette.yellowEA,
  } as TextStyle,

  Image: {
    position: 'absolute',
    width: BOUNTY_IMAGE_SIZE,
    height: BOUNTY_IMAGE_SIZE,
    left: BOUNTY_MARGIN_LEFT,
  },

})

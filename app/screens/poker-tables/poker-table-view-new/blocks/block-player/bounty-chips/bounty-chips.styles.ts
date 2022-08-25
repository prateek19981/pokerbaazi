import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const BOUNTY_CHIP_WIDTH = 38 * Device.tableScale
export const BOUNTY_CHIP_HEIGHT = 16 * Device.tableScale
export const BOUNTY_IMAGE_SIZE = BOUNTY_CHIP_HEIGHT * 0.6

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    width: BOUNTY_CHIP_WIDTH,
    height: BOUNTY_CHIP_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BOUNTY_CHIP_HEIGHT / 2,
    top: -8 * Device.tableScale,
    borderWidth: 0.5 * Device.tableScale,
    borderColor: colors.palette.grey70,

  } as ViewStyle,

  Text: {
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    lineHeight: 12 * Device.tableScale,
    position: 'absolute',
    textAlign: 'center',
    paddingVertical: 0,
    paddingLeft: BOUNTY_IMAGE_SIZE,
    width: '100%',
    height: BOUNTY_CHIP_HEIGHT,
    color: colors.palette.yellowEA,
  },

  Image: {
    width: BOUNTY_IMAGE_SIZE,
    height: BOUNTY_IMAGE_SIZE,
    marginLeft: 4 * Device.tableScale,
    marginBottom: 0.75 * Device.tableScale,
  },

})

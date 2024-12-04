import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const DigitCharRatio = 68 / 72
const DigitCharHeight = 40 * Device.tableScale
const DigitCharWidth = DigitCharHeight * DigitCharRatio

const CONTAINER_WIDTH = Device.tableWidth * 0.7

export const styles = StyleSheet.create({

  CustomAnimationContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 90 * Device.tableScale,
    width: 160 * Device.tableScale,
    height: 160 * Device.tableScale
  } as ViewStyle,

  TournamentStartsContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 260 * Device.tableScale,
    width: CONTAINER_WIDTH,
    height: 36 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TournamentStartsInText: {
    fontFamily: fonts.semibold,
    fontSize: 14 * Device.tableScale,
    color: colors.palette.yellow00
  } as TextStyle,

  DigitContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 310 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    zIndex: Z_INDEX_BLOCKS.RIT
  } as ViewStyle,

  DigitChar: {
    width: DigitCharWidth,
    height: DigitCharHeight
  },

  DigitCharOthers: {
    marginLeft: -10 * Device.tableScale
  }
})

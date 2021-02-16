import { Device } from '@utils'
import { ViewStyle } from 'react-native'

const seatEmojiRadius = 100 * Device.tableScale
const selfEmojiRadius = 150 * Device.tableScale

export const styles = {
  AnimatedContainer: {
    display: 'none',
    position: 'relative',
    zIndex: 100,
    top: Device.tableHeight / 2 - seatEmojiRadius / 2,
    left: Device.tableWidth / 2 - seatEmojiRadius / 2,
    height: seatEmojiRadius,
    width: seatEmojiRadius,
  } as ViewStyle,

  AnimatedSelfContainer: {
    top: Device.tableHeight / 2 - selfEmojiRadius / 2,
    left: Device.tableWidth / 2 - selfEmojiRadius / 2,
    height: selfEmojiRadius,
    width: selfEmojiRadius,
  } as ViewStyle,

  AnimatedLeftSeatContainer: {
    left: (Device.tableWidth / 2 - selfEmojiRadius / 2) + 10,
  } as ViewStyle,

  AnimatedRightSeatContainer: {
    left: (Device.tableWidth / 2 - selfEmojiRadius / 2) - 10,
  } as ViewStyle,

  Container: {
    display: 'none',
  } as ViewStyle,

  LottieView: {
    height: seatEmojiRadius,
    width: seatEmojiRadius,
  } as ViewStyle,

  LottieSelfView: {
    height: selfEmojiRadius,
    width: selfEmojiRadius,
  } as ViewStyle,
}

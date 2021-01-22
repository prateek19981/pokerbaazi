import { Device } from '@utils'
import { ViewStyle } from 'react-native'

const seatEmojiRadius = 110 * Device.tableScale

export const styles = {
  AnimatedContainer: {
    position: 'absolute',
    zIndex: 100,
    top: Device.tableHeight / 2 - seatEmojiRadius / 2,
    left: Device.tableWidth / 2 - seatEmojiRadius / 2,
    height: seatEmojiRadius,
    width: seatEmojiRadius,
    display: 'none',
  } as ViewStyle,

  Container: {
    display: 'none',
  } as ViewStyle,

  LottieView: {
    height: seatEmojiRadius,
    width: seatEmojiRadius,
  } as ViewStyle,
}

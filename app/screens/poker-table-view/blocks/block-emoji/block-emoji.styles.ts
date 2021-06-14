import { Device } from '@utils'
import { ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const seatEmojiRadius = 100 * Device.tableScale
const selfEmojiRadius = 150 * Device.tableScale

export const styles = {
  AnimatedContainer: {
    position: 'absolute',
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

  LottieView: {
    height: seatEmojiRadius,
    width: seatEmojiRadius,
  } as ViewStyle,

  LottieSelfView: {
    height: selfEmojiRadius,
    width: selfEmojiRadius,
  } as ViewStyle,
}

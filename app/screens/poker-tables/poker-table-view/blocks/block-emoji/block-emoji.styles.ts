import { Device } from '@utils'
import { ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const EMOJI_WIDTH = 150 * Device.tableScale
const EMOJI_HEIGHT = 180 * Device.tableScale

export const styles = {

  Container: {
    position: 'absolute',
    height: EMOJI_HEIGHT,
    width: EMOJI_WIDTH,
    zIndex: Z_INDEX_BLOCKS.EMOJI,
  } as ViewStyle,

  EmojiStyle: {
    height: EMOJI_HEIGHT,
    width: EMOJI_WIDTH,
  } as ViewStyle

}

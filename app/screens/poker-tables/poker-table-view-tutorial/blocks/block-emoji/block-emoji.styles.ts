import { Device } from '@utils'
import { ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

const EMOJI_SIZE = 150 * Device.tableScale

export const styles = {

  Container: {
    position: 'absolute',
    height: EMOJI_SIZE,
    width: EMOJI_SIZE,
    zIndex: Z_INDEX_BLOCKS.EMOJI,
  } as ViewStyle,

  EmojiStyle: {
    height: EMOJI_SIZE,
    width: EMOJI_SIZE,
  } as ViewStyle

}

import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { ViewStyle } from 'react-native'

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

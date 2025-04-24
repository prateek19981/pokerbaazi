import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { TABS_BUTTON_POSITION, TABS_BUTTON_SIZE } from '../../poker-table-main/poker-table-main.styles'
import { Z_INDEX_BLOCKS } from '../../poker-table-view/poker-table-view.config.ts'
import { colors } from '@theme'

export const BUTTON_SIDE_MARGIN = 6 * Device.tableScale
export const BUBBLE_BUTTON_SIZE = 44 * Device.tableScale
export const BUBBLE_ICON_SIZE = 27 * Device.tableScale
export const BUBBLE_ICON_POSITION = TABS_BUTTON_POSITION + TABS_BUTTON_SIZE + (11 * Device.tableScale)

export const styles = StyleSheet.create({
  Container: {
    height: BUBBLE_BUTTON_SIZE,
    width: BUBBLE_BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: BUBBLE_ICON_POSITION,
    left: BUTTON_SIDE_MARGIN,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E
  } as ViewStyle,

  BubbleImage: {
    height: BUBBLE_ICON_SIZE,
    width: BUBBLE_ICON_SIZE
  } as ImageStyle
})

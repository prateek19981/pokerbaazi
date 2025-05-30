import { StyleSheet, ViewStyle } from 'react-native'
import { colors, getShadowStyle } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const CARD_ASPECT_RATIO = 174 / 258
const CARD_BORDER_RATIO = 22
export const CARD_WIDTH = 34 * Device.tableScale
export const CARD_HEIGHT = CARD_WIDTH / CARD_ASPECT_RATIO
const CARD_BORDER_RADIUS = CARD_BORDER_RATIO / (258 / CARD_HEIGHT)

export const DEAL_CARD_SCALE = 0.4
export const DEAL_CARD_SCALE_OPEN = 0.85
export const CARD_WIDTH_OPPONENT = CARD_WIDTH * DEAL_CARD_SCALE_OPEN
export const DEAL_CARD_SCALE_OPEN_USER_CURRENT = 1
export const DEAL_CARD_OFFSET_HORIZONTAL = (CARD_WIDTH_OPPONENT / 2.4)
export const DEAL_CARD_OFFSET_HORIZONTAL_SELF = (CARD_WIDTH / 2)
export const DEAL_CARD_PLAYER_OFFSET_HORIZONTAL = 20 * Device.tableScale
export const DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL = 17 * Device.tableScale

export const styles = StyleSheet.create({

  Wrapper: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center'
  },

  Container: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: CARD_BORDER_RADIUS,
    margin: 1.75 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
    aspectRatio: CARD_HEIGHT / CARD_WIDTH,
    justifyContent: 'center'
  } as ViewStyle,

  ShadowView: {
    ...getShadowStyle(7)
  } as ViewStyle,

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    position: 'absolute'
  },

  Bezel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderColor: colors.palette.orange20,
    backgroundColor: colors.transparent,
    borderRadius: 4,
    borderWidth: 1.5 * Device.tableScale
  },

  CardDim: {
    position: 'absolute',
    backgroundColor: colors.palette.black50,
    display: 'none',
    borderRadius: CARD_BORDER_RADIUS
  } as ViewStyle,

  ShowCardDim: {
    display: 'flex'
  } as ViewStyle,

  BorderStyle: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT + 1,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    position: 'absolute'
  },

  Blackout: {
    backgroundColor: colors.palette.black00
  },

  ShowCardIcon: {
    height: 10,
    width: 16,
    alignSelf: 'flex-start',
    position: 'absolute',
    opacity: 1
  },

  Highlight: {
    position: 'absolute',
    bottom: 0,
    left: -3
  }

})

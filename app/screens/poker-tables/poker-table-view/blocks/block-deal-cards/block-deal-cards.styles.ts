import { StyleSheet, ViewStyle, Platform } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const CARD_WIDTH = 34 * Device.tableScale
export const CARD_HEIGHT = 48 * Device.tableScale

export const DEAL_CARD_SCALE = 0.4
export const DEAL_CARD_SCALE_OPEN = 0.95
export const DEAL_CARD_SCALE_OPEN_USER_CURRENT = 1
export const DEAL_CARD_OFFSET_HORIZONTAL = (CARD_WIDTH / 2)
export const DEAL_CARD_PLAYER_OFFSET_HORIZONTAL = 20 * Device.tableScale
export const DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL = 17 * Device.tableScale

export const styles = StyleSheet.create({

  Wrapper: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },

  Container: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2.5 * Device.tableScale,
    margin: 1.75 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
    aspectRatio: CARD_HEIGHT / CARD_WIDTH,
    justifyContent: 'center'
  } as ViewStyle,

  ShadowView: {
    ...Platform.select({
      android: {
        elevation: 7,
      },
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: {
          width: 0,
          height: 7,
        },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      }
    }),
  } as ViewStyle,

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    position: 'absolute',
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
    borderWidth: 1.5 * Device.tableScale,
  },

  BorderStyle: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT + 1,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    position: 'absolute',
  },

  Blackout: {
    backgroundColor: colors.palette.black00,
  },

  ShowCardIcon: {
    height: 10,
    width: 16,
    alignSelf: 'flex-start',
    position: 'absolute',
    opacity: 1,
  },

  Highlight: {
    position: 'absolute',
    bottom: 0,
    left: -3
  }

})

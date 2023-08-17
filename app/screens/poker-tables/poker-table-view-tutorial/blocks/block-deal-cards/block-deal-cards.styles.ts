import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

export const CARD_WIDTH = 34 * Device.tableScale
export const CARD_HEIGHT = 48 * Device.tableScale

export const DEAL_CARD_SCALE = 0.4
export const DEAL_CARD_SCALE_OPEN = 0.95
export const DEAL_CARD_SCALE_OPEN_USER_CURRENT = 1
export const DEAL_CARD_OFFSET_HORIZONTAL = (CARD_WIDTH / 2)
export const DEAL_CARD_PLAYER_OFFSET_HORIZONTAL = 20 * Device.tableScale
export const DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL = 17 * Device.tableScale

export const PERCENTAGE_WIDTH = 38 * Device.tableScale
export const PERCENTAGE_HEIGHT = 14 * Device.tableScale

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

  },

  Card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    position: 'absolute',
  },

  CardFan: {
    width: 40,
    height: 29,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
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

  ShadowContainer: {
    height: CARD_HEIGHT + 10 * Device.tableScale,
    width: CARD_WIDTH + 8 * Device.tableScale,
    top: 0,
    left: -4 * Device.tableScale
  },

  Shadow: {
    aspectRatio: CARD_HEIGHT / CARD_WIDTH,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.43,
    shadowRadius: 9.51,
    elevation: 15,
    justifyContent: 'center'
  },

  Percentage: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    borderRadius: 2 * Device.tableScale,
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF,
    backgroundColor: colors.palette.red121,
    height: PERCENTAGE_HEIGHT,
    width: PERCENTAGE_WIDTH,
    paddingTop: 0,
    paddingBottom: 0,
    includeFontPadding: false,
    top: 2,
    left: 0
  },

  ShowCardIcon: {
    height: 10,
    width: 16,
    alignSelf: 'flex-start',
    position: 'absolute',
    elevation: 20,
  },

  Highlight: {
    position: 'absolute',
    bottom: 0,
    left: -3
  }

})

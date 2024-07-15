import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../../theme'
import { Device } from '../../../../../utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale
const PLAYER_HIGHLIGHT_SIZE_BORDER_WIDTH = 4
const PLAYER_HIGHLIGHT_SIZE = PLAYER_WIDTH + 2 * PLAYER_HIGHLIGHT_SIZE_BORDER_WIDTH

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    alignItems: 'center',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
  },

  Players: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center',
  },

  AvatarContainer: {
    position: 'absolute',
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_WIDTH,
    backgroundColor: colors.palette.black1A,
    borderRadius: PLAYER_WIDTH / 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AvatarRing: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_WIDTH,
    borderRadius: PLAYER_WIDTH / 2,
  },

  Avatar: {
    width: PLAYER_WIDTH,
    height: PLAYER_WIDTH,
    borderRadius: PLAYER_WIDTH / 2,
  },

  Username: {
    marginHorizontal: 3 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 12 * Device.tableScale,
    height: '50%',
    width: 60 * Device.tableScale,
    includeFontPadding: false,
    paddingVertical: 0,
    paddingHorizontal: 3 * Device.tableScale,
  },

  Balance: {
    color: colors.palette.yellow0B,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 13 * Device.tableScale,
    height: '50%',
    includeFontPadding: false,
    width: 60 * Device.tableScale,
    paddingVertical: 0,
  },

  Badge: {
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    top: PLAYER_WIDTH * 0.9,
    backgroundColor: colors.palette.black1,
    height: 34 * Device.tableScale,
    width: PLAYER_WIDTH,
    borderRadius: 6 * Device.tableScale,
    borderWidth: 1.3 * Device.tableScale,
    borderColor: colors.palette.grey70,
    alignItems: 'center',
    justifyContent: 'center',
  },

  Divider: {
    height: 2 * Device.tableScale,
    width: '80%',
  },

  Types: {
    color: colors.palette.yellow79,
    fontFamily: fonts.medium,
    fontSize: 7.5 * Device.tableScale,
    lineHeight: 9 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
    zIndex: 2,
    paddingTop: 6 * Device.tableScale,
    paddingBottom: 6 * Device.tableScale,
  },

  TypesContainer: {
    flex: 1,
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    width: PLAYER_WIDTH,
    top: PLAYER_HEIGHT * 0.75,
  },

  TypesBackground: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    zIndex: 0,
  },

  TypesDivider: {
    height: 2 * Device.tableScale,
    width: '100%',
  },
})

import { ImageStyle, Platform, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS, Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { PLAYER_HEIGHT } from '../../poker-table-view-ofc/blocks/game-players/game-players.styles'

export const styles = StyleSheet.create({

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.REBUY,
    height: Device.screenHeight,
    width: Device.screenWidth
  } as ViewStyle,

  Modal: {
    justifyContent: 'flex-end'
  },

  LottieView: {
    height: '100%',
    width: '100%',
    zIndex: Z_INDEX_BLOCKS.PLAYER + 1
  } as ViewStyle,

  PowerUpTextContainer: {
    position: 'absolute',
    height: Device.screenHeight,
    width: Device.screenWidth,
    justifyContent: 'center',
    alignItems: 'center',
    transformOrigin: 'bottom'
  } as ViewStyle,

  PowerUpOfpTextContainer: {
    bottom: Device.screenHeight * 0.2
  } as ViewStyle,

  PowerUpText: {
    color: colors.palette.yellowFBE2,
    fontFamily: fonts.bold,
    top: 0.1 * Device.screenHeight,
    fontSize: 28,
    lineHeight: 32
  } as TextStyle,

  PowerUpActiveText: {
    color: colors.palette.yellowEC
  } as TextStyle,

  PowerUpContainer: {
    position: 'absolute',
    height: '100%',
    width: '116%',
    left: '-8%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  PowerUpBorder: {
    height: '100%',
    width: 100,
  } as ImageStyle,

  BlockPlayerContainer: {
    position: 'absolute',
    alignItems: 'center',
    marginHorizontal: Device.tableWidth / 2 + Device.tableShiftHorizontal,
    ...Platform.select({
      ios: {
        justifyContent: 'center',
        marginTop: Device.tableHeight / 2 + Device.tableShift,
      },
      android: {
        justifyContent: 'flex-end',
        top: Device.tableHeight + Device.tableShift - Device.tableScale
      }
    })
  } as ViewStyle,

  BlockPlayerContainerOFC: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    // [Manish] hardcoded coordinates (x,y) of bottom player in OFC table
    left: 83 * Device.tableScale,
    ...Platform.select({
      android: {
        top: PLAYER_HEIGHT / 2
      },
      ios: {
        top: -(Device.tableHeight / 2) + PLAYER_HEIGHT
      }
    })
  } as ViewStyle

})
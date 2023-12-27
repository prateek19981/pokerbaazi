import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { ImageStyle } from 'app/components/custom-fast-image'

export const styles = StyleSheet.create({

  PopupContainer: {
    width: Device.tableWidth,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    bottom: -0.1 * Device.screenHeight,
  } as ViewStyle,

  BountyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BountyAmount: {
    position: 'absolute',
    width: 140,
    height: 52,
    resizeMode: 'contain',
  } as ImageStyle,

  BountyText: {
    color: colors.palette.yellow19,
    textShadowColor: colors.palette.black32,
    textShadowOffset: { width: 3, height: 2 },
    textShadowRadius: 5,
    fontSize: 36,
    fontFamily: fonts.bold,
    letterSpacing: 0.15
  } as TextStyle,

  BountyImage: {
    marginVertical: 20,
    width: 120,
    height: 80,
  } as ImageStyle,

  BountyParticipants: {
    color: colors.palette.yellowDC,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 20,
  } as TextStyle,

})

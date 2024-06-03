import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { MID_HAND_ROYALTIES_POSITION } from '../../import/use-game-points'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: 19,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [
      { translateX: MID_HAND_ROYALTIES_POSITION.x },
      { translateY: MID_HAND_ROYALTIES_POSITION.y }
    ],
  } as ViewStyle,

  RoyaltyText: {
    color: colors.palette.yellowF8CA,
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    width: '100%',
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.2 * Device.tableScale },
    textShadowRadius: 0,
  } as TextStyle,

  RoyaltyTextFoul: {
    color: colors.palette.redFE48,
  } as TextStyle

})

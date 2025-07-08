import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { OFC_FANTASY_CHAR_RATIO } from '@assets'

const PLAYERS_LEFT_BADGE_HEIGHT = 15 * Device.tableScale
const PLAYERS_LEFT_BADGE_WIDTH = PLAYERS_LEFT_BADGE_HEIGHT * (158 / 18)

const PLAYERS_LEFT_VALUE_HEIGHT = 40 * Device.tableScale
const PLAYERS_LEFT_VALUE_WIDTH = PLAYERS_LEFT_VALUE_HEIGHT * OFC_FANTASY_CHAR_RATIO

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 4 * Device.tableScale
  } as ViewStyle,

  PlayersLeftValueBadge: {
    width: PLAYERS_LEFT_VALUE_WIDTH,
    height: PLAYERS_LEFT_VALUE_HEIGHT
  } as ImageStyle,

  PlayersLeftBadge: {
    marginTop: 10 * Device.tableScale,
    width: PLAYERS_LEFT_BADGE_WIDTH,
    height: PLAYERS_LEFT_BADGE_HEIGHT
  } as ImageStyle
})

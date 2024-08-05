import { colors } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const LEADBOARD_STAR_HEIGHT_OFFSET = 120

export const styles = StyleSheet.create({

  LeaderboardWinners: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    top: -Device.tableShift - LEADBOARD_STAR_HEIGHT_OFFSET,
    width: Device.screenWidth,
    height: Device.screenHeight,
  } as ViewStyle,

  LeaderboardWinnerContainer: {
    position: 'absolute',
    height: 22,
    width: 22,
  } as ImageStyle,

  WinnerAmountContainer: {
    position: 'absolute',
  },

  WinnerAmount: {
    color: colors.palette.yellow511,
    fontSize: 12,
    fontWeight: 'bold'
  }

})

import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import {
  LEADERBOARD_ICON_POSITION,
  LEADERBOARD_ICON_SIZE
} from '../../../../app/screens/poker-tables/poker-table-view/components/table-leaderboard-button/table-leaderboard-button.styles.ts'

const RIVE_ASPECT_RATIO = 720 / 360
export const RIVE_SCREEN_RATIO = Device.screenWidth / 360
export const RIVE_POSITION = LEADERBOARD_ICON_POSITION + LEADERBOARD_ICON_SIZE - (112 * RIVE_SCREEN_RATIO)

export const styles = StyleSheet.create({
  InputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DropAmountText: {
    height: 50,
    width: 160,
    backgroundColor: colors.palette.blue2SK,
    padding: 12,
    borderRadius: 10,
    marginRight: 20,
  } as TextStyle,

  ControlContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ControlButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green04,
    marginHorizontal: 20,
    paddingHorizontal: 30,
    borderRadius: 10,
    height: 44,
  } as ViewStyle,

  ControlText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

  SplashAnimationContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SplashRive: {
    position: 'absolute',
    height: Device.screenWidth * RIVE_ASPECT_RATIO,
    width: Device.screenWidth,
    top: RIVE_POSITION,
  } as ViewStyle,
})

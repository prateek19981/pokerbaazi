import { ImageStyle, TextStyle, StyleSheet, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { LEADERBOARD_ICON_POSITION } from '../../components/table-leaderboard-button/table-leaderboard-button.styles'

const CONTAINER_HEIGHT = 44 * Device.tableScale
const CONTAINER_POSITION = -Device.tableShift - (5 * Device.tableScale) + LEADERBOARD_ICON_POSITION
const AVATAR_SIZE = 40 * Device.tableScale

export const AvatarGradientColors = [colors.palette.orangeE599, colors.palette.orangeFEFA, colors.palette.yellowF68, colors.palette.orangeEBAF]
export const GradientColors = {
  RANK_UP: [colors.palette.black0B0, colors.palette.black0B0],
  PAY_JUMP: [colors.palette.blue48, colors.palette.black0B0],
  DEFAULT: [colors.palette.orangeE599, colors.palette.orangeFEFA, colors.palette.yellowF68, colors.palette.orangeEBAF]
}
export const GradientBorderColor = {
  PAY_JUMP: { borderColor: colors.palette.blue48 } as ViewStyle,
  RANK_UP: { borderColor: colors.palette.green2CB } as ViewStyle,
  RANK_DOWN: { borderColor: colors.palette.red4C } as ViewStyle
}
export const TitleGradientColor = {
  DEFAULT: [colors.palette.orangeFFF, colors.palette.yellowE28],
  RANK_UP: [colors.palette.green2CB, colors.palette.green2CB],
  RANK_DOWN: [colors.palette.red4C, colors.palette.red4C]
}
export const IconSize = {
  ITM: {
    height: 25,
    width: 17
  } as ImageStyle,
  COIN: {
    height: 31,
    width: 25
  } as ImageStyle,
  ARROW: {
    height: 158,
    width: 21
  } as ImageStyle,
  TICKET: {
    height: 30,
    width: 30,
    marginBottom: 7
  } as ImageStyle
}

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    top: CONTAINER_POSITION,
    right: 6 * Device.tableScale,
    width: 300 * Device.tableScale,
    overflow: 'hidden'
  },

  TableTopMenuButtonStat: {
    alignSelf: 'flex-end',
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    justifyContent: 'center'
  },

  AvatarWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: AVATAR_SIZE,
    width: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderColor: colors.palette.transparent
  } as ViewStyle,

  ItmIconWrapper: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2
  } as ViewStyle,

  ArrowIcon: {
    width: 21 * Device.tableScale,
    height: 22 * Device.tableScale
  } as ImageStyle,

  Avatar: {
    width: AVATAR_SIZE - (4 * Device.tableScale),
    height: AVATAR_SIZE - (4 * Device.tableScale),
    zIndex: 2
  },

  StarIcon: {
    position: 'absolute',
    overflow: 'visible',
    width: 15 * Device.tableScale,
    height: 15 * Device.tableScale,
    top: CONTAINER_POSITION - (5 * Device.tableScale),
    right: AVATAR_SIZE / 2,
    zIndex: 3,
    elevation: 3 // Add elevation to support Android
  } as ImageStyle,

  ITMCoinContainer: {
    position: 'absolute',
    overflow: 'visible',
    width: 15 * Device.tableScale,
    height: 15 * Device.tableScale,
    top: CONTAINER_POSITION + (15 * Device.tableScale),
    right: (AVATAR_SIZE / 2) + (10 * Device.tableScale),
    zIndex: -1
  } as ViewStyle,

  ITMCoinStyle: {
    width: 50,
    height: 50
  } as ImageStyle,

  NotificationContainer: {
    position: 'absolute',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    right: 0,
    zIndex: -1,
    height: CONTAINER_HEIGHT,
    borderRadius: CONTAINER_HEIGHT / 2
  } as ViewStyle,

  Notification: {
    paddingVertical: 8 * Device.tableScale,
    paddingRight: AVATAR_SIZE,
    paddingLeft: 12 * Device.tableScale,
    borderRadius: CONTAINER_HEIGHT / 2,
    zIndex: -1
  } as ViewStyle,

  TextOrder: {
    right: 12 * Device.tableScale,
    paddingLeft: 12 * Device.tableScale,
    gap: 2 * Device.tableScale
  } as ViewStyle,

  ReverseTextOrder: {
    flexDirection: 'column-reverse'
  } as ViewStyle,

  TitleWrapper: {
    height: 15 * Device.tableScale,
    maxWidth: 300 * Device.tableScale,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TicketIcon: {
    width: 15 * Device.tableScale,
    height: 15 * Device.tableScale,
    marginRight: 3
  } as ImageStyle,

  TitleText: {
    width: '100%',
    maxWidth: 300 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
    lineHeight: 15 * Device.tableScale,
    fontFamily: fonts.bold
  } as TextStyle,

  DescriptionText: {
    width: '100%',
    maxWidth: 300 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
    lineHeight: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.greyFCC
  } as TextStyle
})

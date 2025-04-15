import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    overflow: 'hidden'
  } as ViewStyle,
  GradientContainer: {
    marginHorizontal: 16,
    borderRadius: 8,
    overflow: 'hidden'
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  PrimaryText: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  } as TextStyle,
  Icon: { width: 21, height: 24, marginRight: 2 } as ImageStyle,
  GoldText: {
    fontSize: 12,
    color: colors.palette.yellowB5,
    fontFamily: fonts.bold
  },
  TimerText: {
    color: colors.palette.orange,
    fontSize: 10,
    fontFamily: fonts.semibold,
    lineHeight: 16
  },
  TimerContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.black50,
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: 8
  },
  ClockIcon: {
    marginRight: 4
  },
  GreyText: {
    color: colors.palette.grey373
  },
  YellowText: {
    color: colors.palette.yellowB5
  },
  YellowBackground: {
    backgroundColor: colors.palette.yellow181
  },
  MainContainer: {
    paddingTop: 16,
    backgroundColor: colors.palette.white
  },
  MoreIcon: {
    paddingLeft: 5
  },
  RenewButtonContainer: { backgroundColor: colors.palette.transparent, borderWidth: 0, minWidth: 50 }
}))

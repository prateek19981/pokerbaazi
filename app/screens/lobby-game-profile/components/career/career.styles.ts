import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    height: '100%',
    paddingBottom: 24
  } as ViewStyle,

  StatusIcon: {
    height: 28,
    width: 28,
  } as ImageStyle,

  CardTitle: {
    fontSize: 10.5,
    lineHeight: 14.4,
    color: colors.palette.grey92,
    fontFamily: fonts.regular,
  } as TextStyle,

  CardQuantity: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    marginBottom: 2,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CardContentContainer: {
    width: (Device.screenWidth - 48) / 2,
    height: 56,
    flexDirection: 'row',
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingLeft: 9,
    paddingVertical: 10,
    alignItems: 'center',
  } as ViewStyle,

  CardTextContainer: {
    marginLeft: 5,
    width: 116
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
  } as ViewStyle,

  ScoreContainer: {
    marginVertical: 36,
    marginHorizontal: 16,
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  ImageIcon: {
    width: 32,
    height: 40
  },

  ScoreTitle: {
    fontSize: 16,
    lineHeight: 19.2,
    fontFamily: fonts.semibold,
    marginLeft: 7,
    color: colors.inverseBlackWhiteColor
  },
  ScoreSubText: { fontSize: 16, lineHeight: 19.2, fontFamily: fonts.regular },
  ClockContainer: { marginTop: 12, marginHorizontal: 16 },

  StatsContainer: {
    flex: 1,
    marginTop: 24
  },
  AbsoluteCenter: {
    top: Device.screenHeight / 6
  } as ViewStyle,

  PoweredByContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,

  PoweredByText: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
    color: isDark ? colors.palette.grey70 : colors.palette.greyCC,
  } as TextStyle,
})

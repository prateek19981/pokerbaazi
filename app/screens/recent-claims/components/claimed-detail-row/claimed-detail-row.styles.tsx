import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LeftContainer: {
    minWidth: 215,
    flexDirection: 'column',
    justifyContent: 'center'
  } as ViewStyle,
  RightContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  } as ViewStyle,
  JustifyStart: {
    justifyContent: 'flex-start'
  },
  JustifyCenter: {
    justifyContent: 'center'
  },
  Container: {
    flex: 1,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyBEB,
    paddingVertical: 13,
    width: Device.screenWidth - 32,
  } as ViewStyle,
  Heading: {
    fontSize: 12,
    fontFamily: fonts.regular,
    marginBottom: 3,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,
  Subheading: {
    fontSize: 10,
    fontFamily: fonts.medium,
    marginBottom: 3,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,
  Date: {
    color: colors.palette.greyBDB,
    fontSize: 10,
    textTransform: 'uppercase'
  } as TextStyle,
  LeftBorder: {
    borderLeftColor: colors.palette.greyD9,
    borderLeftWidth: 1,
    paddingLeft: 4
  },
  InfoIcon: {
    width: 12,
    height: 12,
    marginLeft: 3
  },
  Tournament: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  Commission: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black00,
    marginVertical: 3
  } as TextStyle,
  PopUpContainer: {
    backgroundColor: colors.palette.greyF2,
    borderRadius: 4,
    minHeight: 70,
    minWidth: 300,
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,
  TourneyName: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium,
    marginTop: 15,
  } as TextStyle,
  TourneyTime: {
    fontFamily: fonts.regular,
    lineHeight: 16,
    fontSize: 12,
    color: colors.palette.black2E
  },
  DateContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  TourneyDate: {
    fontSize: 10,
    lineHeight: 12,
    marginRight: 8
  },
  Gradient: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
})

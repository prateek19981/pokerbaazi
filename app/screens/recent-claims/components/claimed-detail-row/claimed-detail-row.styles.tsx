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
    justifyContent: 'center',
  } as ViewStyle,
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
    marginBottom: 3
  } as TextStyle,
  Subheading: {
    fontSize: 10,
    fontFamily: fonts.medium,
    marginBottom: 3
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
    justifyContent: 'flex-end'
  },
  Commission: {
    fontSize: 10,
    fontFamily: fonts.regular,
    marginVertical: 3
  } as TextStyle,
  PopUpContainer: {
    backgroundColor: colors.palette.greyF2,
    borderRadius: 2,
    minHeight: 70,
    minWidth: 300,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  TourneyName: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,
  TourneyTime: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: colors.palette.grey81
  }
})

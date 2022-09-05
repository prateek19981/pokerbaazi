import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LeftContainer: {
    flex: 1,
    flexGrow: 3,
  } as ViewStyle,
  RightContainer: {
    flexGrow: 2,
    flex: 1,
    alignItems: 'flex-start'
  } as ViewStyle,
  Container: {
    flex: 1,
    flexDirection: 'row'
  } as ViewStyle,
  Heading: {
    fontSize: 12,
    fontFamily: fonts.regular,
    marginVertical: 5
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
  }
})

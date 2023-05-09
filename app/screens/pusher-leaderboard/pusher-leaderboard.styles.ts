import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,
  HeaderStyle: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,
  ScoreContainer: {
    flex: 1,
    alignItems: 'center',
  },
  ScoreHeader: {
    marginTop: 20,
    fontFamily: fonts.bold,
    fontSize: 20,
  },
  Score: {
    fontFamily: fonts.regular,
    fontSize: 20,
    marginTop: 20
  }
})

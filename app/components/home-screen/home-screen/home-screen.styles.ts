import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionParentContainer: {
    paddingBottom: 80,
  } as ViewStyle,

  ScrollToTopButton: {
    bottom: 140
  } as ViewStyle

})

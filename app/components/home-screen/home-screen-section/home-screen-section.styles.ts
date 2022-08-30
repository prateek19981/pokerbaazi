import { StyleSheet, ViewStyle } from 'react-native'

export const HOME_BANNERS_MARGIN_H = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionContainer: {
    marginTop: 6,
    marginBottom: 8,
    flex: 1,
    flexDirection: 'column',
  } as ViewStyle,
})

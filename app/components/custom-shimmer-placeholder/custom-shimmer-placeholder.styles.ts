import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ShimmerContainer: {
    width: 100,
    height: 100,
  } as ViewStyle,

  ShimmerContainerView: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyEC
  } as ViewStyle
})

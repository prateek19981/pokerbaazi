import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ParentContainerStyle: {
      backgroundColor: colors.screenBackgroundColorHigh,
      flex: 1,
    } as ViewStyle,
    HeaderInfoStyle: { width: 18, height: 18 } as ImageStyle,
  })

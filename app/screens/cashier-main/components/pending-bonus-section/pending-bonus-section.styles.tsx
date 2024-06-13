import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    BonusCardView: {
      paddingHorizontal: 10,
      justifyContent: 'center',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueD6,
      marginHorizontal: 15,
      marginVertical: 8,
      borderRadius: 12,
    } as ViewStyle,
  })

import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderText: {
    color: isDark ? colors.palette.white : colors.palette.black,
    fontSize: 15,
    margin: 10
  }
})

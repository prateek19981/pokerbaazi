import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderText: {
    color: isDark? colors.palette.white: colors.palette.black,
    fontSize: 20,
    fontWeight: "bold",
    margin: 10
  }
  })
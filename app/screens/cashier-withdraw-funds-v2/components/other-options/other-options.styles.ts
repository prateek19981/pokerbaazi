import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    OthersSection: {
      paddingTop: 24,
      backgroundColor: colors.screenBackgroundColorHigh,
    },
  })

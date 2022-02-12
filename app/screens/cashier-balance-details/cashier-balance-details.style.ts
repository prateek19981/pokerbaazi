import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Flex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  },
})

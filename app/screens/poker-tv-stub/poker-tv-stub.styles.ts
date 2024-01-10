import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: '#0E101F',
  } as ViewStyle,

  Header: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,
})

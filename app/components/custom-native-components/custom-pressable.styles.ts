import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContainerWithShadow: {
    borderRadius: 6,
    backgroundColor: colors.cardViewBackgroundColor,

    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 14,
  } as ViewStyle,

  Container: {

  } as ViewStyle,
})

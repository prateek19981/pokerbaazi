import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => {
  return StyleSheet.create({
    FlatListContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle
  })
}

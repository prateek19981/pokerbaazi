import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => {
  return StyleSheet.create({
    Container: {
      backgroundColor: colors.palette.blue04,
      flex: 1,
      alignItems: 'center',
    } as ViewStyle,
    FlatListContainer: {
      flex: 1,
      paddingTop: 48,
      width: Device.screenWidth - 32,
    },
    HeaderStyle: {
      backgroundColor: colors.headerColor,
    },
    ActivityIndicator: {
      marginVertical: 20
    } as ViewStyle,
  })
}

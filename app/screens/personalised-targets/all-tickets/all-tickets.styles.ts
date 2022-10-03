import { StyleSheet, ViewStyle } from 'react-native'

import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue04,
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
    paddingTop: 48,
    width: Device.screenWidth - 32,
  } as ViewStyle,

  HeaderStyle: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,
})

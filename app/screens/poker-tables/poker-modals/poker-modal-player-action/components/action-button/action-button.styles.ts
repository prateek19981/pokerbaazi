import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ButtonCommon: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center'
  } as TextStyle,
})

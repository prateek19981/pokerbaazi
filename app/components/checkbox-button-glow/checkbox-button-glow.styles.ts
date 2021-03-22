import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    maxWidth: 120,
  },

  CheckedButtonCommon: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
    flexDirection: 'row',
    backgroundColor: colors.palette.blue48,
    borderRadius: 4,
    borderWidth: 1,
    maxWidth: 115,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  } as ViewStyle,

  CheckedButton: {
    backgroundColor: colors.palette.blue48,
    borderColor: colors.palette.blue06,
  } as ViewStyle,

  UncheckedButton: {
    backgroundColor: colors.palette.black24,
    borderColor: colors.palette.black24,
  } as ViewStyle,

  ButtonLabel: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    marginHorizontal: 2,
  },
})

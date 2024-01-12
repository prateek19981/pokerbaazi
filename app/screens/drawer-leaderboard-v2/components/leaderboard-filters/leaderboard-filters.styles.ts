import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  SelectedFilter: {
    borderRadius: 8,
    backgroundColor: colors.palette.blue67,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.medium,
  },
  SelectedText: {
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
  },
  UnselectedFilter: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.gre7A7,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.medium,
  },
  UnselectedText: {
    color: colors.palette.gre7A7,
    fontSize: 12 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
  },
})

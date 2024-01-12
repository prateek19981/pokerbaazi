import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginTop: 22,
    marginBottom: 16
  },
  FaqContainer: {
    marginHorizontal: -16,
    marginBottom: 32
  },
  FaqTitle: {
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.grey577,
    marginTop: 16
  }
})

import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  Container: {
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

import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SeriesHeader: {
    width: Device.screenWidth,
    paddingHorizontal: 16,
    paddingTop: 16,
    flexDirection: 'row'
  },
  Button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    borderRadius: 8
  },
  LeftButton: {  marginRight: 8 },
  RightButton: {},
  ActiveButton: { borderColor: colors.palette.white, backgroundColor: colors.palette.white },
  ButtonText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.greyA6A
  },
  ActiveLabel: { color: colors.palette.black212 }
})

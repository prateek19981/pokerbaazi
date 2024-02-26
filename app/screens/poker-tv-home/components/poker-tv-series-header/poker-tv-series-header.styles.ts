import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SeriesHeader: {
    width: Device.screenWidth,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  TitleContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  Title: {
    color: colors.palette.greyF9E,
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 21
  },
  ButtonsContainer: { flexDirection: 'row' },
  Button: {
    height: 32,
    width: 84,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.grey646,
    borderRadius: 8,
  },
  LeftButton: { marginTop: 16, marginRight: 16 },
  RightButton: { marginTop: 16 },
  ActiveButton: { borderColor: colors.palette.white },
  ButtonText: { color: colors.palette.grey646 },
  ActiveLabel: { color: colors.palette.white },
  SeriesLogo: { height: 80, width: 80 },
})

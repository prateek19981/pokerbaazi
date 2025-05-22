import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    marginBottom: 16
  },

  HeaderContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    justifyContent: 'center'
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 16 * WIDTH_SCALE,
    lineHeight: 16 * WIDTH_SCALE,
    fontFamily: fonts.semibold,
    color: colors.palette.grey200
  } as TextStyle,

  HeaderArrow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE,
    borderRadius: 24,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  winnerTile: {
    backgroundColor: colors.white,
    height: 142,
    width: 110,
    marginHorizontal: 20
  },

  carousel: {
    paddingHorizontal: 10,
    marginBottom: 16
  }
})

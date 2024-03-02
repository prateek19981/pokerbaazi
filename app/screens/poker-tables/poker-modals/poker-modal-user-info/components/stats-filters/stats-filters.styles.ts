import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const SHOTS_LOGO_HEIGHT = 28

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 12,
  } as ViewStyle,

  FilterContainer: {
    width: 120,
    height: 32,
    borderWidth: 1,
    borderColor: colors.palette.black11,
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderRadius: 6,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4,
  } as ViewStyle,

  ShotsLogo: {
    height: SHOTS_LOGO_HEIGHT,
    width: SHOTS_LOGO_HEIGHT * 4.84,
  }
})

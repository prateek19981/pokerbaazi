import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FilterContainer: {
    width: 120,
    height: 32,
    borderWidth: 1,
    borderColor: colors.palette.blue53,
    backgroundColor: colors.palette.black13,
    borderRadius: 8,
    marginHorizontal: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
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
})

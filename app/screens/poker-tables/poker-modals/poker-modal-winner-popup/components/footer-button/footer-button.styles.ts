import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ShareContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.yellow704,
    borderWidth: 1,
    borderColor: colors.palette.brown0F,
    width: 130,
    height: 40,
    marginHorizontal: 10,
    borderRadius: 8,
    flexDirection: 'row'
  } as ViewStyle,

  Share: {
    width: 20,
    height: 20,
    marginRight: 4,
  } as ImageStyle,

  ShareText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 4,
  } as TextStyle,
})

import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  Container: {
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  IconBack: {
    height: 40,
    width: 40,
  } as ViewStyle,

  IconAvatar: {
    height: 32,
    width: 32,
    borderColor: colors.palette.white,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,
})

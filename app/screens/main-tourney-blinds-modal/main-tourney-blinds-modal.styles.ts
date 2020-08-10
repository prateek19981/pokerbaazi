import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  Header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyA7,
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
    borderBottomColor: colors.palette.greyE6,
    borderBottomWidth: 1,
  } as ViewStyle,
  Column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  } as ViewStyle,
  Minion: {
    fontSize: 10, color: colors.palette.grey71, fontFamily: fonts.regular,
  },
  Paragraph: { fontSize: 14, fontFamily: fonts.regular },
  Empty: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 250,
  } as ViewStyle,

})


import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '../../../../theme'
import { Color } from '../../../../utils/colors'
export const BlindStructureModalScreenStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Color.GREY_A7,
  } as ViewStyle,
  row: {
    flexDirection: 'row',
    borderBottomColor: Color.GREY_E6,
    borderBottomWidth: 1,
  } as ViewStyle,
  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  } as ViewStyle,
  minion: {
    fontSize: 10, color: Color.GREY_71, fontFamily: fonts.regular,
  },
  paragraph: { fontSize: 14, fontFamily: fonts.regular },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 250
  } as ViewStyle,

})

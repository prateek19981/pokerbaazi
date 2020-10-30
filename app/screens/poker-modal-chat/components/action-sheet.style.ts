import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  modalContent: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginLeft: 8,
    marginRight: 8,
    marginBottom: 80,
  } as ViewStyle,

  ActionSheetText: {
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular
  } as TextStyle,

  actionSheetView: {
    backgroundColor: colors.palette.black46,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: colors.palette.white60,
    paddingVertical: 15,
    paddingLeft: 20,
    paddingRight: 20,
    marginHorizontal: 25,
  } as ViewStyle,

  SecondLastAction: {
    borderBottomWidth: 0,
    backgroundColor: colors.palette.black46,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  } as ViewStyle,

  LastAction: {
    borderBottomWidth: 0,
    justifyContent: 'center',
    backgroundColor: colors.palette.black46,
    marginTop: 8,
    paddingLeft: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  } as ViewStyle,

  Option: {
    justifyContent: 'center',
    paddingLeft: -20
  } as ViewStyle,

  HoriZontalTopRadius: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  } as ViewStyle
})

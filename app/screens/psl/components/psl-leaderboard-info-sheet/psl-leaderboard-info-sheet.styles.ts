import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ToastContainer: {
    height: 560,
    justifyContent: 'flex-end'
  } as ViewStyle,

  ItemContainer: {
    width: Device.screenWidth,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 16,
    paddingBottom: Device.insetBottom + 16
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.palette.black212,
    textAlign: 'center'
  } as TextStyle,

  DialogView: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: colors.palette.blueF4,
    marginTop: 16
  } as ViewStyle,

  DialogTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.palette.black3C,
    marginBottom: 4,
  } as TextStyle,

  DialogItemRow: {
    flexDirection: 'row',
    width: '95%'
  } as ViewStyle,

  DialogPointer: {
    height: 5,
    width: 5,
    marginLeft: 8,
    marginRight: 6,
    borderRadius: 4,
    backgroundColor: colors.palette.grey7C,
    top: 6
  } as ViewStyle,

  DialogDesc: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.grey7C
  } as TextStyle,

  DividerView: {
    backgroundColor: colors.palette.greyDA,
    borderColor: colors.palette.greyDA,
    borderBottomWidth: 1,
    marginVertical: 12,
    width: '100%'
  } as ViewStyle
})

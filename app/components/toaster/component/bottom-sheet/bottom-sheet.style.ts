import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  Container: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    top: 0,
    right: 0,
    backgroundColor: colors.palette.black42
  } as ViewStyle,

  HandleIndicatorStyle: {
    width: 52,
  } as ViewStyle,

  ContentContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  } as ViewStyle,

  TextContainer: {
    flex: 1,
  } as ViewStyle,

  Header: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.palette.black212
  } as TextStyle,

  Message: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey373,
  } as TextStyle,

  SheetImage: {
    width: 110,
    height: 110,
  } as ImageStyle,

})

import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ImageStyle: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden'
  },

  HomeImage: {
    height: 355,
    width: Device.screenWidth,
    marginTop: -2,
    resizeMode: 'contain',
  } as ImageStyle,

  BottomContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 16,
  } as ViewStyle,

  PreHeader: {
    color: colors.palette.grey909,
    fontSize: 10,
    lineHeight: 16,
    letterSpacing: 2
  } as TextStyle,

  Header: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 20,
    fontFamily: fonts.medium,
    lineHeight: 24,
    letterSpacing: 0.3,
    marginVertical: 8
  } as TextStyle,

  Description: {
    color: colors.palette.grey909,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.06,
    textAlign: 'center'
  } as TextStyle,

  ButtonContainer: {
    margin: 32
  } as ViewStyle,

  JoinTableImage: {
    width: 160,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    paddingBottom: 5
  } as ImageStyle,

  JoinTable: {
    color: colors.palette.brown6B,
    fontFamily: fonts.semibold,
    fontSize: 14,
    letterSpacing: 0.28,
    textTransform: 'uppercase'
  } as TextStyle,

  CreateTable: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    letterSpacing: 0.28,
    color: colors.palette.black2A1,
    textTransform: 'uppercase'
  } as TextStyle,

  CreateImage: {
    width: 160,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 5
  } as ImageStyle,
})

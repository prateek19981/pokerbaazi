import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  BGImage: {
    width: Device.screenWidth,
    height: 211,
    justifyContent: 'flex-end',
  } as ImageStyle,

  DetailContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'flex-end',
  } as ViewStyle,

  LiveText: {
    backgroundColor: colors.palette.red25,
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 15,
    alignSelf: 'center',
    paddingVertical: 4,
    paddingHorizontal: 9.5,
    borderRadius: 2,
    fontFamily: fonts.medium,
  } as TextStyle,

  RemainderButton: {
    borderRadius: 5,
    backgroundColor: colors.palette.white03,
    borderColor: colors.palette.white03,
    alignContent: 'center',
  } as ViewStyle,

  RemainderText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 15,
  } as TextStyle,

  TitleContainer: {
    paddingLeft: 20,
    marginTop: 12
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.bold
  } as TextStyle,

  Tag: {
    fontSize: 12,
    lineHeight: 20,
    fontFamily: fonts.light
  } as TextStyle,
})

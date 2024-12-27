import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24
  } as ViewStyle,

  RankBGImageContainer: {
    height: 240,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.palette.white008,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: colors.palette.black8004
  } as ViewStyle,

  HeaderMT: {
    marginTop: 16
  } as ViewStyle,

  RankBGImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  RankBackground: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 20,
    paddingHorizontal: 2,
    position: 'absolute',
    top: 12,
    left: 24
  } as ImageStyle,

  RankText: {
    fontSize: 11,
    lineHeight: 11,
    fontWeight: '600',
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle,

  AvatarRingImage: {
    width: 130,
    height: 120,
    marginBottom: 7
  } as ImageStyle,

  AvatarImage: {
    width: 130,
    height: 120
  } as ImageStyle,

  UserName: {
    color: colors.palette.white,
    fontSize: 17,
    fontWeight: '400',
    fontFamily: fonts.regular
  } as TextStyle,

  Location: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    fontWeight: '400',
    fontFamily: fonts.regular
  } as TextStyle,

  UserMedallionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 7,
    backgroundColor: colors.palette.black00,
    width: 150,
    height: 30,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.yellowFFD59,
    marginTop: 13
  } as ViewStyle,

  UserMedalContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  UserMedalIcon: {
    width: 19,
    height: 21
  } as ImageStyle,

  UserMedalCount: {
    marginLeft: 4,
    color: colors.palette.greyD3D,
    fontSize: 15,
    fontFamily: fonts.regular,
    fontWeight: '400'
  } as TextStyle
})

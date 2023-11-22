import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 16,
    paddingVertical: 30,
  } as ViewStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
  } as ViewStyle,

  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  JoinButton: {
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    width: 140,
    height: 48
  } as ViewStyle,

  JoinButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  CardView: {
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 18,
    backgroundColor: colors.cardViewBackgroundColor,
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  InviteCodeText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212,
    letterSpacing: 0.064,
    marginRight: 10
  } as TextStyle,

  CopyText: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey6C,
    fontFamily: fonts.regular,
  } as TextStyle,

  InviteCodeView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 5,
    padding: 15,
    borderColor: isDark ? colors.palette.white : colors.palette.black212,
    marginTop: 22,
    marginBottom: 5,
    backgroundColor: isDark ? colors.palette.grey010 : colors.palette.grey675,
    width: '100%',
  } as ViewStyle,

  LottiWrapper: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LottiView: {
    height: 200,
    width: Device.screenWidth - 36 * 2,
    alignItems: 'center',
    alignSelf: 'center'
  } as ViewStyle,

  TableCreatedText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.green22,
    textAlign: 'center',
    marginTop: 15
  } as TextStyle,

  ShareCodeText: {
    textAlign: 'center',
    fontSize: 16,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  HomeImage: {
    height: 360,
    width: 'auto',
    resizeMode: 'contain',
  } as ImageStyle,

  ImageContainer: {
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    overflow: 'hidden'
  } as ViewStyle,

  Desc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginBottom: 17,
    textAlign: 'center'
  }

})

import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blue04,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60,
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
    height: 50,
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5
  } as ViewStyle,

  JoinButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CardView: {
    height: 170,
    marginHorizontal: 16,
    padding: 10,
    marginTop: 30,
    paddingVertical: 25,
  } as ViewStyle,

  InviteCodeText: {
    fontSize: 20,
    fontFamily: fonts.regular,
    color: colors.palette.grey6C
  } as TextStyle,

  CopyText: {
    fontSize: 14,
    color: colors.palette.grey6C
  } as TextStyle,

  InviteCodeView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 5,
    padding: 15,
    borderColor: colors.palette.grey70,
    marginVertical: 22
  } as ViewStyle,

  InviteCodeWrapper: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 30,
    paddingVertical: 18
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

  ShareablePrivateTableWrapper: {
    flexDirection: 'row',
    marginVertical: 30
  } as ViewStyle,

  ShareCodeText: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey6C
  } as TextStyle

})

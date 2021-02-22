import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    width: Device.screenWidth * 0.8,
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  SafeAreaContainer: {
    height: '100%',
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 40,
    right: 0,
    left: 0,
    alignSelf: 'center',
  } as ViewStyle,

  HeaderTextContainer: {
    flexDirection: 'row',
    marginLeft: Device.horizontalScale(71)
  } as ViewStyle,

  HeaderText: {
    marginTop: 4,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 23
  } as TextStyle,

  HeaderContainer: {
    height: 95,
    paddingTop: 20,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderInfoContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  StakeContainer: {
    flexDirection: 'row',
    marginLeft: 14,
    marginBottom: Device.isIOS ? 8 : 0,
    justifyContent: 'flex-end',
    // alignItems: 'center',
  } as ViewStyle,

  StakeText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  IdContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: 5,
    marginBottom: Device.isIOS ? 8 : 0,
    flexDirection: 'row'
  } as ViewStyle,

  IdText: {
    color: colors.palette.grey82,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  TabContainer: {
    flex: 1,
  } as ViewStyle,

  FooterContainer: {
    height: 60 + Device.insetBottom / 2,
    paddingHorizontal: 32,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RecordText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    lineHeight: 13,
    textAlign: 'center',
    bottom: 2,
  } as TextStyle,

  FooterActionContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RecordHelper: {
    display: 'flex',
    position: 'absolute',
    width: Device.screenWidth * 0.8,
    top: 38,
    left: 0,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'center',
    alignContent: 'center',
  } as ViewStyle,

  RecordHelperText: {
    flex: 1,
    color: colors.palette.grey9E,
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 14,
    textAlign: 'center',
  } as TextStyle,

})

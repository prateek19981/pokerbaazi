import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ShadowContainer: {
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0,
  } as ViewStyle,

  Container: {
    margin: 16,
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TitleContainer: { flex: 3, marginRight: 16 } as ViewStyle,
  Title: {
    fontSize: 14,
    fontFamily: fonts.medium,
    letterSpacing: 0.021,
    color: colors.palette.black212,
    marginBottom: 6
  } as TextStyle,

  Date: {
    fontSize: 10,
    color: colors.palette.gre7A7
  } as TextStyle,

  RewardContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Amount: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.green0F,
    marginBottom: 4
  } as TextStyle,

  BottomContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.grayF9,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    paddingVertical: 8,
    alignItems: 'center'
  } as ViewStyle,

  RefText: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.018,
    color: colors.palette.gre7A7
  } as TextStyle,

  RefNo: {
    fontFamily: fonts.medium
  } as TextStyle,

  CopyButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10
  },

  CopyIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 25,
    width: 25,
    borderRadius: 10,
    overflow: 'hidden'
  } as ViewStyle,

  RewardType: {
    fontSize: 12,
    color: colors.palette.black80,
    alignSelf: 'flex-end'
  } as TextStyle,

  CopiedText: {
    color: colors.palette.black212,
    fontSize: 12
  } as TextStyle,

  ErrorDetail: {
    fontSize: 18,
    color: colors.palette.black212,
    fontFamily: fonts.medium,
  } as TextStyle,

  ErrorContainer: {
    marginTop: 60,
  },
  PaddingBottom: {
    paddingBottom: Device.windowHeight * 0.1,
  } as ViewStyle,

  ButtonStyle: {
    paddingVertical: 12,
    backgroundColor: colors.palette.blue04,
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonTextStyle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24
  } as TextStyle,
  LottieContainer: {
    paddingBottom: 32,
    marginHorizontal: 20,
  } as ViewStyle,
})

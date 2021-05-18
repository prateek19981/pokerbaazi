import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth
const TAB_WIDTH = width / 4
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2
export const styles = StyleSheet.create({

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  Container: {
    flex: 1,
  } as ViewStyle,

  TabBarStyle: {
    elevation: 4.5,
    height: 43,
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 10
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  TopContainer: {
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    padding: 0,
    marginHorizontal: 20,
    marginVertical: 10,
    alignItems: 'center'
  } as ViewStyle,

  InitialLayout: {
    width: width,
    height: 43,
  },

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.regular,
    textTransform: 'capitalize',
    width: width / 4,
    textAlign: 'center'
  } as TextStyle,

  ForgotPasswordView: {
    justifyContent: 'center',
  } as ViewStyle,

  CouponInputText: {
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    padding: 5,
    width: 80,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  ApplyText: {
    position: 'absolute',
    right: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  TabsContainer: {
    height: 43,
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  TabsShadowContainer: {
    backgroundColor: colors.palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,

  HowItWorksContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  NoImageContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  NoImageText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC
  } as TextStyle,

})

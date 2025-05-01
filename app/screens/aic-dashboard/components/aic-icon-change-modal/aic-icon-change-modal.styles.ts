import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyle = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ImageBackgroundImage: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  } as ImageStyle,

  HeaderBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 160,
    height: 80
  },

  InnerContainer1: {
    flexDirection: 'row',
    paddingVertical: 24,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  AicIconContainer: {
    width: 48,
    height: 48,
    paddingTop: 2,
    paddingRight: 4.483,
    paddingBottom: 2,
    paddingLeft: 4.444,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginRight: 16
  } as ViewStyle,

  ImageAicIcons: {
    marginRight: 16,
    marginLeft: 16,
    height: 44,
    width: 39
  } as ImageStyle,

  InnerContainer2: {
    borderTopWidth: 1,
    borderColor: colors.palette.whiteE8E6,
    paddingVertical: 24,
    paddingHorizontal: 16
  } as ViewStyle,

  TextStyle: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.09
  } as TextStyle,

  TransitionContainer: {
    gap: 20,
    paddingHorizontal: 12,
    paddingVertical: 16,
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: 12,
    backgroundColor: colors.palette.whiteFB
  } as ViewStyle,

  BodyTextStyle: {
    color: colors.palette.grey373,
    textAlign: 'center',
    fontSize: 13,
    fontStyle: 'normal',
    lineHeight: 16,
    letterSpacing: 0.048,
    fontFamily: fonts.semibold
  } as TextStyle,

  PokerBaaziLogo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'stretch'
  } as ViewStyle,

  PokerBaaziLogoBlue: {
    height: 80,
    width: 80,
    marginRight: 15
  } as ImageStyle,

  PokerBaaziLimitChangeArrow: {
    width: 60,
    height: 20
  } as ImageStyle,

  PokerBaaziLogoGolden: {
    height: 80,
    width: 80,
    marginLeft: 15
  } as ImageStyle,

  BtnWrapper: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 10
  } as ViewStyle,

  CancelBtn: {
    display: 'flex',
    height: 48,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    marginRight: 20
  } as ViewStyle,

  CancelText: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '500'
  } as TextStyle,

  ChangeNowBtn: {
    display: 'flex',
    height: 48,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    flexGrow: 1,
    flexShrink: 0,
    flexBasis: 0,
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB5,
    borderWidth: 0
  } as ViewStyle,

  ChangeNowBtnText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '500'
  } as TextStyle
}))

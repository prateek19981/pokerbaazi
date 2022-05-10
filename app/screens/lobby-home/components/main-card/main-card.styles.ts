import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const cardViewParams = {
  cornerRadius: 20,
  cardElevation: 20,
  cardMaxElevation: 20,
  maxHeight: Device.isFree ? '100%' : 450,
}

export const styles = StyleSheet.create({

  ButtonContainer: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  } as ViewStyle,

  Content: {
    marginTop: 8,
  } as ViewStyle,

  TitleTextTwo: {
    flex: 1
  } as TextStyle,

  ContentCorrection: {
    marginBottom: -12,
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 10,
    left: 0,
    opacity: 0.9,
  },

  ContentText: {
    paddingLeft: 24,
    fontSize: 14,
    lineHeight: 36,
    fontFamily: fonts.regular,
    opacity: 0.9,
    color: colors.palette.white,
  } as TextStyle,

  ContentValue: {
    paddingLeft: 24,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  ContentValueCorrection: {
    marginTop: -8,
  } as TextStyle,

  EyeButton: {
    height: 32,
    borderWidth: 1,
    borderColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderRadius: 4,
  } as ViewStyle,

  HitSlop: {
    bottom: 20,
    left: 20,
    right: 20,
    top: 20,
  },

  IconContainer: {
    paddingHorizontal: 7,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  ImageContainer: {
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  } as ViewStyle,
  LottieContainer: {
    width: '100%',
  } as ViewStyle,

  ImageContainerBackground: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ModalTouchable: {
    flex: 1
  } as ViewStyle,

  QuickSeatButtonContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.palette.white,
    borderRadius: 4,
    flexDirection: 'row',
    zIndex: 100,
  } as ViewStyle,

  QuickSeatButtonInner: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  QuickSeatText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 30,
  } as TextStyle,

  ScreenMainImage: {
    width: '100%',
    // height: null,
    resizeMode: 'cover',
    aspectRatio: 264 / 248,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: -32,
  } as ImageStyle,
  LottieView: {
    width: '100%',
    aspectRatio: 264 / 248,
    marginBottom: -32,
  } as ViewStyle,

  TextContainer: {
    paddingTop: 24,
    paddingHorizontal: 12,
  } as ViewStyle,

  Title: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  } as ViewStyle,

  TitleCorrection: {
    marginTop: 25,
  } as ViewStyle,

  TitleText: {
    lineHeight: 26,
    fontSize: 18,
    fontFamily: fonts.bold,
  } as TextStyle,

  TitleUnder: {
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.white,
  } as ViewStyle,

  ToolTip: {
    position: 'absolute',
    alignSelf: 'center',
    top: 0,
    right: 60,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: 150,
    borderRadius: 10,
    backgroundColor: colors.palette.white,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 10,
    // },
    // shadowOpacity: 0.53,
    // shadowRadius: 13.97,
    //
    // elevation: 21,
  } as ViewStyle,

  ToolTipCorrection: {
    top: 7,
    right: 53,
  } as ViewStyle,

  ToolTipIcon: { } as ImageStyle,

  ToolTipIconContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
  } as ImageStyle,

  ToolTipIconContainerCorrection: {
    top: 15,
    right: 15,
  } as ImageStyle,

  ToolTipText: {
    padding: 10,
  } as TextStyle,
  TriangleWrapper: {
    position: 'absolute',
    top: 20,
    right: -15,
    width: 24,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center'
  },
  Triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.transparent,
    borderStyle: "solid",
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 19,
    borderLeftColor: colors.transparent,
    borderRightColor: colors.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: "90deg" }],
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-start',
    marginHorizontal: 25,
    borderRadius: 21,
    maxHeight: cardViewParams.maxHeight
  } as ViewStyle,

  SvgIconBlack: {
    color: colors.palette.black,
  } as ViewStyle,

  SvgIconWhite: {
    color: colors.palette.white,
  } as ViewStyle,

  LockImage: {
    width: 16,
    height: 16,
    resizeMode: 'cover',
    marginRight: 10,
  } as ImageStyle,
})

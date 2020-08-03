import { ImageStyle, TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { colors } from '../../../../theme'

export const lobbyMainCarouselCardStyles = StyleSheet.create({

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

  ContentCorrection: {
    marginBottom: -12,
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 10,
    left: 0,
    opacity: 0.9,
  } as ImageStyle,

  ContentText: {
    paddingLeft: 24,
    fontSize: 14,
    lineHeight: 36,
    fontFamily: 'FiraSans-Regular',
    opacity: 0.9,
    color: colors.palette.white,
  } as TextStyle,

  ContentValue: {
    paddingLeft: 24,
    fontSize: 16,
    fontFamily: 'FiraSans-Regular',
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

  ImageContainerBackground: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ModalTouchable: {
    flex: 1
  } as ViewStyle,

  QuickSeatButtonContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.palette.white,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  QuickSeatText: {
    fontSize: 14,
    fontFamily: 'FiraSans-Medium',
    lineHeight: 30,
  } as TextStyle,

  ScreenMainImage: {
    width: '100%',
    height: null,
    resizeMode: 'cover',
    aspectRatio: 264 / 248,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: -32,
  } as ImageStyle,

  TextContainer: {
    paddingTop: 24,
    paddingHorizontal: 24,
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
    fontSize: 22,
    fontFamily: 'FiraSans-Bold',
  } as TextStyle,

  TitleUnder: {
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.white,
  } as ViewStyle,

  ToolTip: {
    position: 'absolute',
    alignSelf: 'center',
    top: 15,
    right: 60,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: 150,
    borderRadius: 10,
    backgroundColor: colors.palette.white,

    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.53,
    shadowRadius: 13.97,

    elevation: 21,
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

  Triangle: {
    position: 'absolute',
    top: 10,
    left: '100%',
    borderWidth: 10,
    borderLeftColor: colors.transparent,
    borderRightColor: colors.transparent,
    borderBottomColor: colors.transparent,
    borderTopColor: colors.transparent,
  } as TextStyle,

  Wrapper: {
    justifyContent: 'flex-start',
    borderRadius: 20,
    marginHorizontal: 25,
    // TO DO: need to add a shadow
  } as ViewStyle,

  Card: {
    borderRadius: 16,
    elevation: 4,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  } as ViewStyle,

  svgIconBlack: {
    color: colors.palette.black,
  } as ViewStyle,

  svgIconWhite: {
    color: colors.palette.white,
  } as ViewStyle
})

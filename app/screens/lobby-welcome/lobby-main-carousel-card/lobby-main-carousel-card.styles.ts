import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../utils/colors'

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
    // fontFamily: 'FiraSans-Regular',
    opacity: 0.9,
    color: Color.WHITE,
  } as TextStyle,

  ContentValue: {
    paddingLeft: 24,
    fontSize: 16,
    // fontFamily: 'FiraSans-Regular',
    color: Color.WHITE,
  } as TextStyle,

  ContentValueCorrection: {
    marginTop: -8,
  } as TextStyle,

  EyeButton: {
    height: 32,
    borderWidth: 1,
    borderColor: Color.WHITE,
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
    backgroundColor: Color.WHITE,
  } as ViewStyle,

  ModalTouchable: {
    flex: 1
  } as ViewStyle,

  QuickSeatButtonContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: Color.WHITE,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  QuickSeatText: {
    fontSize: 14,
    // fontFamily: 'FiraSans-Medium',
    lineHeight: 30,
  } as TextStyle,

  ScreenMainImage: {
    width: '100%',
    height: null,
    resizeMode: 'contain',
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
    // fontFamily: 'FiraSans-Bold',
  } as TextStyle,

  TitleUnder: {
    borderBottomWidth: 2,
    borderBottomColor: Color.WHITE,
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
    backgroundColor: Color.WHITE,

    shadowColor: Color.SHADOW_COLOR,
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

  ToolTipIcon: {} as ImageStyle,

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
    borderLeftColor: Color.WHITE,
    borderRightColor: Color.TRANSPARENT,
    borderBottomColor: Color.TRANSPARENT,
    borderTopColor: Color.TRANSPARENT,
  } as TextStyle,

  Wrapper: {
    justifyContent: 'flex-start',
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 30,
    marginHorizontal: 25,
    // TO DO: need to add a shadow
  } as ViewStyle,

  svgIconBlack: {
    color: Color.BLACK,
  } as ViewStyle,

  svgIconWhite: {
    color: Color.WHITE,
  } as ViewStyle
})

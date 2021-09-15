import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  FX: {
    flex: 1,
  },

  CustomYoutubeIframeView: {
    backgroundColor: colors.palette.black00
  },

  Scroll: {
    flex: 1,
    paddingHorizontal: 17,
    marginTop: 22
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey41
  } as TextStyle,

  DescriptionHeading: {
    fontFamily: fonts.medium,
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as TextStyle,

  Description: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41
  } as TextStyle,

  ReadMore: {
    lineHeight: 20,
    fontSize: 12,
    // marginTop: 12,
    color: colors.palette.blue28
  } as TextStyle,

  PostVideoHeader: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
    marginTop: 24,
    marginBottom: 16
  } as TextStyle,

  StickyBottomTile: {
    alignItems: 'center',
    backgroundColor: colors.palette.greyE1,
    flexDirection: 'row',
    width: Device.screenWidth,
    bottom: 0,
  } as ViewStyle,

  PlaylistModal: {
    height: Device.screenHeight - (Device.horizontalScale(211) + 50 + 21),
    backgroundColor: colors.palette.white,
    bottom: 0,
  } as ViewStyle,

  PlaylistModalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 0
  } as ViewStyle,

  QuizTile: {
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    paddingLeft: 0,
    paddingRight: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey4E4,
  },

  ModalStyle: { bottom: 0 },

  BottomTileThumbnail: {
    height: 70,
    width: 70
  } as ViewStyle,

  BottomTileTextContainer: {
    flex: 1,
    paddingHorizontal: 18
  } as ViewStyle,

  BottomTileTitle: {
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  BottomTileDescription: {
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  BottomTileIcon: {
    marginRight: 20,
    transform: [{ rotate: '-180deg' }]
  } as ViewStyle,

  TileListingScroll: {
    paddingHorizontal: 25
  } as ViewStyle,

  PromotionCard: {
    marginVertical: 34
  } as ViewStyle,

  ListHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: 35,
    marginLeft: 25,
    marginBottom: 20,
    marginTop: 31.5
  } as ViewStyle,

  ListHeading: {
    color: colors.palette.grey41,
    opacity: 0.5,
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  CrossIcon: {
    opacity: 0.5
  } as ViewStyle,

  ThankYou: { lineHeight: 21.6, fontWeight: '500', fontSize: 18, textAlign: 'center', marginTop: 23.5 } as TextStyle,

  StarContainer: {
    flexDirection: 'row',
    marginHorizontal: 76,
    justifyContent: 'space-between',
    marginVertical: 21,
  } as ViewStyle,

  IconStyle: { height: 25, width: 25 } as ViewStyle,

  NextHeading: {
    marginHorizontal: 25,
    color: colors.palette.grey41,
    fontSize: 12,
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 16,
  } as TextStyle,

  NextItemContainer: { marginHorizontal: 22.5 },

  PromotionContainer: {
    marginHorizontal: 17.5,
    marginVertical: 34,
  } as ViewStyle,

  WebView: { opacity: 0.99 }

})

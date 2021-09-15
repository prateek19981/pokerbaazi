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
  } as ViewStyle

})

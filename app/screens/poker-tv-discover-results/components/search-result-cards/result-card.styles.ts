import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  PlayerCardContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 16
  },
  PlayerThumbnailContainer: {
    width: 32 * WIDTH_SCALE,
    height: 32 * WIDTH_SCALE,
    borderRadius: 4,
    backgroundColor: colors.palette.white008,
    padding: 4,
    marginRight: 12
  },
  PlayerThumbnailAll: { width: 54 * WIDTH_SCALE, height: '100%', alignSelf: 'center', position: 'absolute' },
  TagImageContainer: {
    width: 40 * WIDTH_SCALE,
    height: 40 * WIDTH_SCALE
  },
  TagImage: {
    width: '100%',
    height: '100%'
  },
  InnerPlayerThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 4
  },
  PlayerNameContainer: {
    width: 320 * WIDTH_SCALE
  },
  ShortsCardContainer: {
    width: 156 * WIDTH_SCALE,
    height: 276 * WIDTH_SCALE
  },
  VideoCardContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 16
  },
  VideoThumbnailContainer: {
    width: 96 * WIDTH_SCALE,
    height: 54 * WIDTH_SCALE,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: colors.palette.white008,
    borderWidth: 0.5,
    borderColor: colors.palette.white008,
    overflow: 'hidden',
    resizeMode: 'cover'
  },
  VideoThumbnailOuterContainer: {
    width: 96 * WIDTH_SCALE,
    height: 54 * WIDTH_SCALE,
    marginRight: 12
  },
  VideoTag: { position: 'absolute', width: 32, height: 32, right: -2, top: -2, zIndex: 1 },
  ShortsThumbnailContainer: {
    width: 96 * WIDTH_SCALE,
    height: 54 * WIDTH_SCALE,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: colors.palette.white008,
    borderWidth: 0.5,
    borderColor: colors.palette.white008,
    overflow: 'hidden'
  },
  ShortsThumbnailAll: { width: 30 * WIDTH_SCALE, height: '100%', alignSelf: 'center', position: 'absolute' },
  TagThumbnailContainer: {
    width: 96 * WIDTH_SCALE,
    height: 54 * WIDTH_SCALE,
    borderRadius: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white008,
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  },
  CollectionThumbnail: { width: 60 * WIDTH_SCALE, height: 54 * WIDTH_SCALE, alignSelf: 'center' },
  SeriesThumbnail: { width: '100%', height: '100%', alignSelf: 'center' },
  VideoTextContainer: {
    width: 220 * WIDTH_SCALE
  },
  ResultCardTitle: {
    fontSize: 14,
    color: colors.palette.greyF2,
    fontFamily: fonts.medium
  },
  CurrentProgress: {
    position: 'absolute',
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    width: 0,
    backgroundColor: colors.palette.red
  },

  TotalProgress: {
    flexDirection: 'row',
    width: '88%',
    alignSelf: 'center',
    height: 2,
    bottom: 2,
    borderRadius: 4,
    backgroundColor: colors.palette.whiteF29,
    marginHorizontal: 16,
    position: 'absolute'
  },
  PlayIconWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginLeft: 6,
    marginBottom: 6
  },
  PokerTvShortsCardContainer: { marginBottom: 16 },
  CardTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.medium
  }
})
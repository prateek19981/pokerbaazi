import { fonts } from '@theme'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'

export const SPECIAL_SERIES_TAB_BAR_HEIGHT = Device.isAndroid ? 59 : 79

export const makeStyles = (colors: any) => StyleSheet.create({
  ContainerMini: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: colors.inverseBlackWhiteColor,
    backgroundColor: colors.inverseWhiteBlackColor,
  } as ViewStyle,

  ContainerLarge: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 1
  } as ViewStyle,

  TitleTextMini: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 10
  } as TextStyle,

  CircularWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  MusicControlIcon: {
    height: 10,
    width: 10,
    resizeMode: 'contain',
  } as ImageStyle,

  MusicControlButton: {
    position: 'absolute',
    zIndex: 100,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  } as ViewStyle,

  AnimatedProgress: {
    backgroundColor: colors.palette.black00,
    borderRadius: 20
  },

  SpecialSeriesMusicElement: {
    width: '100%',
  } as ViewStyle,

  Icon: {
    width: 30,
    height: 30
  } as ImageStyle,

  MusicBiggerControlIcon: {
    height: 18,
    width: 18
  } as ImageStyle,

  BlurView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 10,
    backgroundColor: colors.palette.black1AD8
  },

  IconWrapper: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TitleTextLarge: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 30
  } as TextStyle,

  IconView: {
    backgroundColor: colors.palette.grayA5,
    borderRadius: 4,
    padding: 5
  } as ViewStyle,

  HitSlop: {
    top: 15,
    right: 15,
    bottom: 15,
    left: 15,
  },

  HitSlopText: {
    left: 0,
    right: 8,
    top: 10,
    bottom: 10,
  }

})

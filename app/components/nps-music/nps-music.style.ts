import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { Device } from '../../utils/device'

export const SPECIAL_SERIES_TABBAR_HEIGHT = Device.isAndroid ? 59 : 79

export const styles = StyleSheet.create({
  NpsMusic: {
    flexDirection: 'row',
    borderRadius: 20 * Device.tableScale,
    alignSelf: 'center',
    alignItems: 'center',
    shadowColor: colors.palette.black4D,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
    zIndex: 10,
    borderWidth: 1,
    borderColor: colors.palette.blueD93
  } as ViewStyle,

  HomeNpsMusic: {
    borderWidth: 1,
    borderRadius: 20 * Device.tableScale,
  } as ViewStyle,

  OtherScreen: {
    borderWidth: 1,
    borderRadius: 20 * Device.tableScale,
  },

  SpecialSeriesNpsMusic: {
    position: 'absolute',
    borderWidth: 0,
    borderRadius: 0,
  } as ViewStyle,

  NpsAnthemText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginHorizontal: 10
  } as TextStyle,

  CircularWrapper: {
    position: 'relative',
    overflow: 'hidden'
  } as ViewStyle,

  MusicControlIcon: {
    height: 8,
    width: 8,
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
    backgroundColor: colors.palette.gray52,
    borderRadius: 20
  },

  SpecialSeriesMusicElement: {
    width: '100%',
  } as ViewStyle,

  NpsIcon: {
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
    paddingVertical: 10
  },

  NpsIconWrapper: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NpsAnthemBiggerText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 30
  } as TextStyle,

  NpsIconView: {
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

})

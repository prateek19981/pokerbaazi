import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const BANNER_WIDTH = Device.screenWidth - 32
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.whiteFF
  } as ViewStyle,

  HeaderOverflow: {
    backgroundColor: colors.palette.green1F6
  } as ViewStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
  } as ViewStyle,

  ScrollableHeaderBackground: {
    backgroundColor: colors.palette.green1F6
  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.palette.whiteFF,
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 22
  } as ViewStyle,

  IntroText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.black80,
  } as TextStyle,

  OFCVideoContainer: {
    flex: 1,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  VideoImage: {
    width: BANNER_WIDTH,
    height: (BANNER_WIDTH * 184) / 328,
  },

  HandContentContainer: {
    flex: 1,
    marginTop: 30,
  } as ViewStyle,

  HandContentHeader: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  HandContentHeaderText: {
    flex: 1,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  OFCPineappleLogo: {
    marginLeft: 12,
    width: 70,
    height: 104,
  },

  ScoresContainerShadow: {
    marginTop: -16,
    zIndex: 100,
    backgroundColor: colors.palette.whiteFF,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.palette.greyE6,
  } as ViewStyle,

  RowContainerHeader: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: colors.palette.black05,
    height: 40,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    alignItems: 'center',
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyEC,
    height: 40,
    alignItems: 'center',
  } as ViewStyle,

  EqualWidth: {
    width: '33%',
    textAlign: 'center',
  } as TextStyle,

  ScoreTextHeader: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  ScoreText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212
  } as TextStyle,

  FantasyExplainImage: {
    alignSelf: 'center',
    marginTop: 30,
  },

  FloatingActionContainer: {
    position: 'absolute',
    bottom: Device.insetBottom || 10,
    right: 16,
    borderRadius: 100,
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 10,
    backgroundColor: colors.palette.green1F6,
    borderWidth: 1,
    borderColor: colors.palette.white20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  PlayNowText: {
    color: colors.palette.whiteFF,
    fontSize: 14,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  RedirectionIcon: {
    width: 24,
    height: 24,
    marginLeft: 12,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.whiteFF,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

})

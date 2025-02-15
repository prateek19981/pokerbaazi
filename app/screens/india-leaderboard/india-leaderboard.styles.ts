import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    position: 'relative',
    flex: 1,
    backgroundColor: colors.palette.black00,
    paddingTop: 2
  },
  StateHeaderLineContainerBorder: {
    marginHorizontal: 16,
    marginTop: 12,
    flexDirection: 'row',
    borderColor: colors.palette.yellowB6,
    borderRadius: 4,
    borderWidth: 0.5
  },
  StateHeaderLineTextBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  containerStyle: { flex: 1 },
  StateHeaderText: {
    color: colors.palette.gold8E,
    fontSize: 10,
    marginHorizontal: 10
  },
  StateHeaderLineArrowBox: {
    width: 28,
    height: 28,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  },
  ArrowIcon: {
    height: 10,
    width: 10,
    transform: [{ rotate: '-90deg' }]
  } as ImageStyle,

  HeaderLineContainerBorder: {
    borderColor: colors.palette.gold4A,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5
  },
  HeaderLineContainer: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  HeaderText: {
    color: colors.palette.gold8E,
    fontSize: 12,
    marginVertical: 6
  },
  ContentContainerStyle: {
    width: Device.screenWidth - 32,
    flexGrow: 1,
    paddingTop: Device.horizontalScale(50),
    alignItems: 'center'
  },
  EmptyViewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16
  },
  EmptyViewHeading: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  EmptyViewSubHeading: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 4
  },
  EmptyViewInfo: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  },
  EmptyViewInfoContainer: {
    borderRadius: 62,
    borderWidth: 1,
    borderColor: colors.palette.white12,
    paddingHorizontal: Device.screenWidth * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    paddingVertical: 8
  },

  IconQuestion: {
    marginLeft: 4
  },

  FlightIcon: {
    width: 18,
    height: 23,
    marginRight: 7
  },

  NoDataIcon: {
    marginBottom: 16,
    width: Device.horizontalScale(150),
    height: Device.horizontalScale(135)
  },

  ListHeader: {
    marginTop: 16,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingRight: 16,
    paddingTop: 8,
    paddingBottom: 11,
    borderRadius: 8
  },

  ListHeaderText: {
    color: colors.palette.greyD3D,
    fontSize: 12
  },
  RowJustifyBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InfoIcon: {
    marginLeft: 4
  },
  RankContainer: {
    width: 56,
    paddingLeft: 14
  },
  WinAtLeastView: {
    marginBottom: -4,
    width: Device.screenWidth,
    alignItems: 'center',
    justifyContent: 'center'
  },
  WinAtLeastText: {
    color: colors.palette.greyF2,
    fontSize: 10,
    lineHeight: 16
  },
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle,
  BottomRowGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.palette.transparent,
    paddingTop: 25,
    paddingBottom: 24
  },
  BottomRowGradientWithWinText: {
    paddingTop: 25
  },
  KycHeaderText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.bold,
    marginHorizontal: 10
  },
  KycInfoIcon: {
    height: 28,
    width: 28,
    marginLeft: 12
  },
  KycHeaderLineContainerBorder: {
    flexDirection: 'row',
    borderColor: colors.palette.yellowB6,
    backgroundColor: colors.palette.black00,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 0.5
  },
  KycStateHeaderLineArrowBox: {
    width: 44,
    height: 52,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  KycArrowIcon: {
    height: 15,
    width: 15,
    transform: [{ rotate: '-90deg' }]
  } as ImageStyle
}))

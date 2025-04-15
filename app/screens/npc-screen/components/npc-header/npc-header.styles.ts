import { Device } from '@baazi-games/rn-utils-device'
import { HEADER_HEIGHT } from '@components'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

const bannerIndiaHeight = (260 / 360) * Device.screenWidth
const bannerStateHeight = (298 / 360) * Device.screenWidth
const bannerWinnerStateHeight = (330 / 360) * Device.screenWidth
export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    height: bannerIndiaHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black00
  },
  StateContainer: {
    height: bannerStateHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black00
  },
  WinnerStateContainer: {
    height: bannerWinnerStateHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black00
  },
  HeaderContainerStyle: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  HeaderTitle: {
    color: colors.palette.gold8E,
    fontSize: 12,
    fontWeight: fonts.regular
  } as TextStyle,

  SearchContainer: {
    padding: 8
  },

  BodyStyle: {
    marginTop: HEADER_HEIGHT,
    paddingTop: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  WinnerState: {
    marginTop: 4,
    alignItems: 'center',
  },
  HeaderLineContainer: {
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  WinnerStateIcon: {
    width: 180,
    height: 28
  },
  WinnerStateText: {
    marginHorizontal: 10,
    color: colors.palette.gold8E,
    fontSize: 12
  },

  BodyInfo: {
    alignItems: 'center'
  },

  TouchableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },

  ArrowIcon: {
    height: 10,
    width: 10,
    marginLeft: 8
  } as ImageStyle,

  HeaderIconStyle: {
    height: Device.horizontalScale(124),
    width: Device.horizontalScale(124)
  },

  HeaderImageContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  MedalsEarnedStyle: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    lineHeight: 16
  },

  MedalRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 12
  },

  MedalRowMT: {
    marginTop: 12
  },

  MedalIcon: {
    height: 18,
    width: 16,
    marginRight: 2,
    marginLeft: 8
  },

  MedalIconMarginNone: {
    marginLeft: 0
  },

  MedalText: {
    color: colors.palette.goldenFF,
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 18
  }
}))

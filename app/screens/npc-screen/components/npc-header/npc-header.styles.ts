import { Device } from '@baazi-games/rn-utils-device'
import { HEADER_HEIGHT } from '@components'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, ViewStyle } from 'react-native'

const bannerHeight = (260 / 360) * Device.screenWidth
const carouselHeight = Math.min(bannerHeight, 194 + HEADER_HEIGHT)
export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    justifyContent: 'space-between',
    height: carouselHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black00
  },
  HeaderContainerStyle: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  SearchContainer: {
    padding: 8
  },

  BodyStyle: {
    marginTop: HEADER_HEIGHT,
    paddingTop: 20,
    paddingBottom: 11,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },

  WinnerState: {
    borderColor: colors.palette.gold4A,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5
  },
  HeaderLineContainer: {
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  WinnerStateIcon: {
    width: 16,
    height: 13
  },
  WinnerStateText: {
    marginHorizontal: 10,
    color: colors.palette.gold8E,
    fontSize: 12
  },

  BodyInfo: {
    flex: 1,
    alignItems: 'center'
  },

  TouchableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 14,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.gold4A
  },

  ArrowIcon: {
    height: 10,
    width: 10,
    marginLeft: 8
  } as ImageStyle,

  HeaderIconStyle: {
    height: 124,
    width: 124
  },

  HeaderImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  MedalsEarnedStyle: {
    color: colors.palette.greyD3D,
    fontSize: 12,
    lineHeight: 16
  },

  MedalRow: {
    marginTop: 2,
    alignItems: 'center',
    flexDirection: 'row'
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
    fontFamily: fonts.bold
  }
}))

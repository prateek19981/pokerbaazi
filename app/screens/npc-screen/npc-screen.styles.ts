import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  },

  HeaderTitle: {
    color: colors.palette.gold8E,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  SearchContainer: {
    padding: 8
  },

  HeaderImageContainer: {
    marginTop: -1
  } as ViewStyle,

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
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.palette.transparent,
    paddingTop: 25,
    paddingBottom: 24
  },
  BottomRowGradientWithWinText: {
    paddingTop: 25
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
  } as ImageStyle,
  StateHeaderLineTextBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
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
}))

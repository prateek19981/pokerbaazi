import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const MARGIN_HORIZONTAL = 10
const IMAGE_WIDTH = 160
const IMAGE_HEIGHT = IMAGE_WIDTH * 100 / 160
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
  } as ViewStyle,

  ContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    height: '70%',
    width: '100%',
    justifyContent: 'space-between',
  } as ViewStyle,

  ContentWrapper: {
    height: '50%',
    width: '100%',
    justifyContent: 'space-between'
  } as ViewStyle,

  Text: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  } as TextStyle,

  ActiveText: {
    color: colors.palette.yellow00,
  } as TextStyle,

  CrossIconStyle: {
  },

  contentWrapper: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },

  GameTypeImageContainer: {
    marginHorizontal: MARGIN_HORIZONTAL,
    marginVertical: 12,
  } as ViewStyle,

  GameTypeImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
  },

})

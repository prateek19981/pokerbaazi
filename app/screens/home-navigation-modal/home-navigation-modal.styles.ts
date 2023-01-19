import { Animated, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const MARGIN_HORIZONTAL = 10
const IMAGE_WIDTH = 160
const IMAGE_HEIGHT = IMAGE_WIDTH * 100 / 160
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  ContentWrapper: {
    height: 600,
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
    alignItems: 'flex-end',
  } as ViewStyle,

  FlatListContainer: {
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center'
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
    marginTop: 20,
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

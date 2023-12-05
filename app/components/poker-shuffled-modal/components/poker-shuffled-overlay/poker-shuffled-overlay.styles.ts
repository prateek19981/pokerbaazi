import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { CustomImageStyle } from '@components'
import { HEIGHT } from '../../styles'

export const styles = StyleSheet.create({
  ActiveBadge: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
    // alignSelf: 'stretch'
  },

  Container: {
    position: 'absolute',
    top: 100,
    bottom: 40,
    left: 30,
    right: 20,
    justifyContent: 'space-between',
    zIndex: 10,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  Logo: {
    width: 106,
    height: 32,
  } as CustomImageStyle,

  HeaderRightContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  HeaderButton: {
    padding: 5,
    margin: 6,
  } as ViewStyle,

  ShareButton: {
    alignSelf: 'center',
  } as ViewStyle,

  Share: {
    width: 184 * HEIGHT / 812,
    height: 47 * HEIGHT / 812,
  } as CustomImageStyle,

  Slash: {
    position: 'absolute',
    height: 25,
    width: 2,
    backgroundColor: colors.palette.white,
    left: 12,
    top: 2,
    transform: [{ rotate: '30deg' }]
  } as ViewStyle,
})

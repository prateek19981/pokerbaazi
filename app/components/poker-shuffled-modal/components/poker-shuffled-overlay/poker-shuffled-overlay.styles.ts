import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { CustomImageStyle } from '@components'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 90,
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
    margin: 3,
  } as ViewStyle,

  ShareButton: {
    alignSelf: 'center',
  } as ViewStyle,

  Share: {
    width: 184,
    height: 47,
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

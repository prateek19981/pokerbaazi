import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  ImageBackground: {
    position: 'absolute',
    width: '100%',
    height: 67,
    resizeMode: 'stretch'
  },
  ButtonLabel: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 13,
    marginStart: 3,
  },
})

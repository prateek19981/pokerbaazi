import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SafeViewContainer: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  Container: { flex: 1, justifyContent: 'space-around' },

  Lottie: { flex: 0.3 },

  Text: {
    fontSize: 18,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginBottom: 8,
  },

  SubText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginBottom: 38,
  },

  Button: {
    width: 192,
    height: 45,
    borderRadius: 8,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue67,
    alignSelf: 'center',
  },

  ButtonText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
})

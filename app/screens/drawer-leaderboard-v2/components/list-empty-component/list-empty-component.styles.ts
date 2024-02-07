import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  ErrorWithoutBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 26,
    paddingTop: Device.verticalScale(16)
  },
  ErrorDetailText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.palette.greyF9C,
    marginTop: 10,
    marginBottom: 16,
  } as TextStyle,
  ErrorButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
  } as TextStyle,
  ErrorInfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    fontSize: 16,
    textAlign: 'center',
  } as TextStyle,
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,
  DoubleQuote: {
    transform: [{ rotateY: '180deg' }]
  }
})

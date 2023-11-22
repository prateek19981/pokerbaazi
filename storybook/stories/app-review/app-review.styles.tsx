import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CustomFacebookButton: {
    height: 50,
    width: 200,
    marginVertical: 20,
    borderRadius: 10,
    backgroundColor: colors.palette.blueFacebook,
    justifyContent: 'center',
    alignItem: 'center',
    alignContent: 'center'
  } as ViewStyle,

  CustomFacebookText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  ProfilePicStyle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.palette.grey99,
  },

  CustomFacebookKey: {
    fontFamily: fonts.regular,
    color: colors.palette.black,
    textAlign: 'center',
    fontSize: 14,
  } as TextStyle,

  CustomFacebookValue: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    textAlign: 'center',
    fontSize: 18,
  } as TextStyle,
})

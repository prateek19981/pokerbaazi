import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  CustomFacebookButton: {
    height: 40,
    width: 80,
    marginVertical: 20,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: colors.palette.blueFacebook,
    justifyContent: 'center',
    alignItem: 'center',
    alignContent: 'center'
  } as ViewStyle,

  CustomFacebookText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
    textAlign: 'center',
    textTransform: 'uppercase',
  } as TextStyle,

  ProfilePicStyle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.palette.grey99,
  } as ViewStyle,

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

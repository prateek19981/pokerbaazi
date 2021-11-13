import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
export const styles = StyleSheet.create({

  Container: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.palette.black18,
    borderRadius: 10,
    padding: 14,
  } as ViewStyle,

  ErrorTitle: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF,
    lineHeight: 80,
    textAlign: 'center',
    justifyContent: 'center',
  } as TextStyle,

  ErrorDetail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey97,
    textAlign: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  } as TextStyle,

  TableTopButtons: {
    paddingTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 40,
    paddingVertical: 40,
  } as ViewStyle,

  Button: {
    flex: 1,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green4E,
    marginHorizontal: 20,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

})

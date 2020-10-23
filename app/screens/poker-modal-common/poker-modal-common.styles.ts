import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Wrapper: {
    backgroundColor: colors.palette.black67,
    height: '100%',
    justifyContent: 'center',
    zIndex: 6,
  },

  Container: {
    backgroundColor: colors.palette.black18,
    borderColor: colors.palette.black1A,
    // flex: 1,
    marginHorizontal: 40,
    borderRadius: 4,
    // alignItems: 'center',
  },

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },

  ContentText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 20,
    marginHorizontal: 24,
  },

  buttonContainer: {
    backgroundColor: colors.palette.black46,
    // flex: 1,
    // borderRadius: 5,
    width: 80,
    // height: 40,
    // marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    // textAlign: 'center',
    // marginVertical: 10,
  },

  ContentContainer: {
    flexDirection: 'row',
    height: 40,
    marginHorizontal: '5%',
    justifyContent: 'space-around',
    marginVertical: 10,
    // alignItems: 'center',
  },
})

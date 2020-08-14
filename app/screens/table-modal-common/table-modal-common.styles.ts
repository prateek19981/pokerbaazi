import {
  StyleSheet,
} from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  Modal: {
    backgroundColor: colors.palette.transparent,
    flex: 1,
    justifyContent: 'center',
    margin: 0,
  },
  Wrapper: {
    backgroundColor: colors.palette.black67,
    height: '100%',
    justifyContent: 'center',
  },
  Container: {
    backgroundColor: colors.palette.black18,
    borderColor: colors.palette.black1A,
    height: 274,
    width: '100%',
    alignSelf: 'center',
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
  OkButtonContainer: {
    backgroundColor: colors.palette.black46,
    borderRadius: 5,
    width: 113,
    height: 40,
    marginHorizontal: 5,
  },
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
  ContentContainer: {
    flexDirection: 'row',
    bottom: 24,
    height: 40,
    position: 'absolute',
    width: '90%',
    marginHorizontal: '5%',
    justifyContent: 'center',
  },
})

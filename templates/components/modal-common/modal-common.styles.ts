import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native'
import { colors, fonts } from '../../../app/theme'

export const modalCommonStyles = StyleSheet.create({
  Modal: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'center',
    margin: 0,
  },
  Wrapper: {
    backgroundColor: colors.palette.black_67,
    height: '100%',
    justifyContent: 'center',
  },
  PopupContainer: {
    backgroundColor: colors.palette.black_18,
    borderColor: colors.palette.black_1a,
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
    backgroundColor: colors.palette.black_46,
    borderRadius: 5,
    // bottom: 24,
    width: 113,
    height: 40,
    // alignSelf: 'center',
    // position: 'absolute'
    marginHorizontal: 5,
  },
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
  Container:{
    flexDirection: 'row',
    bottom: 24,
    height: 40,
    position: 'absolute',
    width: '90%',
    marginHorizontal: '5%',
    justifyContent: 'center',
  }
})

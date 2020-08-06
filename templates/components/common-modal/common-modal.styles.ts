import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native'
import { fonts } from '../../../app/theme'

export const commonModalStyles = StyleSheet.create({
  Modal: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'center',
    margin: 0,
  },
  Wrapper: {
    backgroundColor: '#00000067',
    height: '100%',
    justifyContent: 'center',
  },
  PopupContainer: {
    backgroundColor: '#182932',
    borderColor: '#13181A',
    height: 274,
    width: '100%',
    alignSelf: 'center',
  },
  HeaderText: {
    color: '#ffffff',
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
  ContentText: {
    color: '#ffffff',
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 20,
    marginHorizontal: 24,
  },
  OkButtonContainer: {
    backgroundColor: '#163646',
    borderRadius: 5,
    // bottom: 24,
    width: 113,
    height: 40,
    // alignSelf: 'center',
    // position: 'absolute'
    marginHorizontal: 5,
  },
  ButtonText: {
    color: '#ffffff',
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
})

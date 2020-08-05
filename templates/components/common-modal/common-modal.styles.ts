import {
  Dimensions,
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native'
import { color } from '../../../../theme'
import {
  safeAreaInsetsBottom,
  safeAreaInsetsTop,
  TABLE_BASE,
  tableDimensions,
} from '../../adjuster'
import { Color } from '../../../../utils/colors'
import React from 'react'

const absolute = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }
const screen = Dimensions.get('window')

export const commonModalStyles = StyleSheet.create({
  Modal: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'center',
    margin: 0,
  },
  Wrapper: {
    backgroundColor: Color.SHADOW_06,
    height: '100%',
    justifyContent: 'center',
  },
  PopupContainer: {
    backgroundColor: Color.BLACK_18,
    borderColor: Color.BLACK_13,
    height: 274,
    width: '100%',
    alignSelf: 'center',
  },
  HeaderText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
  ContentText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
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
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
  },
})

import React from 'react'
import * as Font from 'expo-font';
import {Image, Text, TextInput} from 'react-native'

const defaultFontNames = {
  'light': 'FiraSans-Light',
  'regular': 'FiraSans-Regular',
  'medium': 'FiraSans-Medium',
  'semibold': 'FiraSans-SemiBold',
  'bold': 'FiraSans-Bold',
  'italic': 'FiraSans-Italic',
}

const defaultFontPaths = {
  'FiraSans-Light': require('./fonts/FiraSans-Light.ttf'),
  'FiraSans-Regular': require('./fonts/FiraSans-Regular.ttf'),
  'FiraSans-Medium': require('./fonts/FiraSans-Medium.ttf'),
  'FiraSans-SemiBold': require('./fonts/FiraSans-SemiBold.ttf'),
  'FiraSans-Bold': require('./fonts/FiraSans-Bold.ttf'),
  'FiraSans-Italic': require('./fonts/FiraSans-Italic.ttf'),
}

const defaultTextStyle = {
  fontFamily: 'FiraSans-Regular'
}

export const font = defaultFontNames

export const initFonts = async () => {

  // Refer to ./assets/fonts/custom-fonts.md for instructions
  await Font.loadAsync(defaultFontPaths)

  // @ts-ignore
  Image.defaultProps = Image.defaultProps || {};

  // @ts-ignore
  Image.defaultProps.fadeDuration = 0;

  // @ts-ignore
  Text.defaultProps = Text.defaultProps || {};

  // @ts-ignore
  Text.defaultProps.allowFontScaling = false;

  // @ts-ignore
  TextInput.defaultProps = Text.defaultProps || {};

  // @ts-ignore
  TextInput.defaultProps.allowFontScaling = false;

  // @ts-ignore
  const originalTextRender = Text.render

  // @ts-ignore
  Text.render = function (...args) {
    const origin = originalTextRender.call(this, ...args)
    return React.cloneElement(origin, {style: [defaultTextStyle, origin.props.style]})
  }

}

import React from 'react'
import * as Font from 'expo-font';
import {Image, Text, TextInput} from 'react-native'

const defaultTextStyle = {
  fontFamily: 'FiraSans-Regular'
}

export const initFonts = async () => {

  // Refer to ./assets/fonts/custom-fonts.md for instructions
  await Font.loadAsync({
    'FiraSans-Bold': require('./FiraSans-Bold.ttf'),
    'FiraSans-Italic': require('./FiraSans-Italic.ttf'),
    'FiraSans-Light': require('./FiraSans-Light.ttf'),
    'FiraSans-Medium': require('./FiraSans-Medium.ttf'),
    'FiraSans-Regular': require('./FiraSans-Regular.ttf'),
    'FiraSans-SemiBold': require('./FiraSans-SemiBold.ttf'),
  })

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

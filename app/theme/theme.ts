import React from 'react'
import { Image, Text, TextInput } from 'react-native'
import { fonts } from './fonts'

const defaultTextStyle = {
  fontFamily: fonts.regular,
  fontSize: 14,
  fontWeight: 'normal',
}

// INFO: https://react-native-elements.github.io/react-native-elements/docs/customization.html#using-themeprovider

const theme = {
  Button: {
    titleStyle: {
      ...defaultTextStyle, // Otherwise buttons won't have same font
    },
  },
}

export const initTheme = async (callback = null) => {
  // @ts-ignore
  Image.defaultProps = Image.defaultProps || {}

  // @ts-ignore
  Image.defaultProps.fadeDuration = 0

  // @ts-ignore
  Text.defaultProps = Text.defaultProps || {}

  // @ts-ignore
  Text.defaultProps.allowFontScaling = false

  // @ts-ignore
  TextInput.defaultProps = Text.defaultProps || {}

  // @ts-ignore
  TextInput.defaultProps.allowFontScaling = false

  // @ts-ignore
  const originalTextRender = Text.render

  // @ts-ignore
  Text.render = function (...args) {
    const origin = originalTextRender.call(this, ...args)
    return React.cloneElement(origin, { style: [defaultTextStyle, origin.props.style] })
  }

  if (callback) {
    callback(theme)
  }

  return theme
}

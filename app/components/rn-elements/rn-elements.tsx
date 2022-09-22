import React from 'react'
import { ThemeProvider, Text, Divider, Input, CheckBox as RealCheckBox, Header, Button, HeaderProps } from 'react-native-elements'

import { images } from '@utils'

import { CustomImage } from '../custom-native-components'

import { styles } from './rn-elements.styles'

const CheckBox = (props) => {

  return (
    <RealCheckBox
      checkedIcon={<CustomImage source={images['image_checkbox_checked']} style={styles.CheckIcon}/>}
      uncheckedIcon={<CustomImage source={images['image_checkbox_unchecked']} style={styles.CheckIcon}/>}
      {...props}
    />
  )
}

export {
  ThemeProvider,
  Text,
  Divider,
  Input,
  CheckBox,
  Header,
  Button,
  HeaderProps
}

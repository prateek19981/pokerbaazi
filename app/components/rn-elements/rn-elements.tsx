import React from 'react'
import { Text, Divider, Input, CheckBox as RNECheckBox, Header, Button, HeaderProps } from '@rneui/base'

import { images } from '@utils'

import { CustomImage } from '../custom-native-components'

import { styles } from './rn-elements.styles'

const CheckBox = (props: any) => {

  return (
    <RNECheckBox
      checkedIcon={<CustomImage source={images['image_checkbox_checked']} style={styles.CheckIcon}/>}
      uncheckedIcon={<CustomImage source={images['image_checkbox_unchecked']} style={styles.CheckIcon}/>}
      {...props}
    />
  )
}

export {
  Text,
  Divider,
  Input,
  CheckBox,
  Header,
  Button
}
export type { HeaderProps }


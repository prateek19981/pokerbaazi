import React, { FunctionComponent } from 'react'
import { TouchableOpacity } from 'react-native'

import { config } from '@config'

import { CustomTouchableOpacityProps } from './custom-touchable-opacity.props'

export const CustomTouchableOpacity: FunctionComponent<CustomTouchableOpacityProps> = (props) => {
  return (<TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} {...props}/>)
}

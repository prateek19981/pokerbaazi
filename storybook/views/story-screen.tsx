import * as React from 'react'
import { View, ViewStyle } from 'react-native'
import { Device } from '../../app/utils'

const Root: ViewStyle = { backgroundColor: '#f0f0f0', flex: 1 }

export const StoryScreen = props => (
  <View style={Root}>
    {props.children}
  </View>
)

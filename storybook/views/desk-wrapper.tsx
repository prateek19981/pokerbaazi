import { JSX } from 'react'
import * as React from 'react'
import { View, ViewStyle } from 'react-native'
import { Device } from '@utils'

const Container: ViewStyle = {
  justifyContent: 'center',
  alignItems: 'center',
  overflow: 'hidden',
  backgroundColor: '#eee'
}

const Desk: ViewStyle = {
  width: Device.tableWidth,
  height: Device.tableHeight,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center'
}

export const DeskWrapper = (props: {children: JSX.Element | JSX.Element[]; style: ViewStyle}): JSX.Element => (
  <View style={[Container, props.style]}>
    <View style={[Desk, props.style]}>
      {props.children}
    </View>
  </View>
)

import * as React from 'react'
import { Text, TextStyle, View, ViewStyle } from 'react-native'

const Root: ViewStyle = { backgroundColor: '#eee' }
const Title: TextStyle = { fontWeight: '600', color: '#3d3d3d' }
const TitleWrapper: ViewStyle = {}
const UseCaseWrapper: ViewStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  borderTopColor: '#e6e6e6',
  borderTopWidth: 1,
  flexDirection: 'row',
}
const UseCaseText: TextStyle = {
  fontSize: 10,
  color: '#666',
  paddingHorizontal: 4,
  paddingBottom: 2,
}
const Usage: TextStyle = { color: '#666', fontSize: 10, paddingTop: 0 }
const Header: ViewStyle = {
  paddingTop: 20,
  paddingBottom: 10,
  paddingHorizontal: 10,
  borderBottomColor: '#e6e6e6',
  borderBottomWidth: 1,
}
const Component: ViewStyle = { backgroundColor: '#fff' }

export interface UseCaseProps {
  /** The title. */
  text: string
  /** When should we be using this? */
  usage?: string
  /** The component use case. */
  children: React.ReactNode
  /** A style override. Rarely used. */
  style?: ViewStyle
  /** Don't use any padding because it's important to see the spacing. */
  noPad?: boolean
  /** Don't use background color because it's important to see the color. */
  noBackground?: boolean
}

export function UseCase(props: UseCaseProps) {
  const style = {
    ...Component,
    ...{ padding: props.noPad ? 0 : 10 },
    ...{ backgroundColor: props.noBackground ? 'rgba(0,0,0,0)' : Component.backgroundColor },
    ...props.style,
  }
  return (
    <View style={Root}>
      <View style={Header}>
        <View style={UseCaseWrapper}>
          <Text style={UseCaseText}>Use Case</Text>
        </View>
        <View style={TitleWrapper}>
          <Text style={Title}>{props.text}</Text>
        </View>
        {props.usage ? <Text style={Usage}>{props.usage}</Text> : null}
      </View>
      <View style={style}>{props.children}</View>
    </View>
  )
}

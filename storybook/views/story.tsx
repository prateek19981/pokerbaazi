import * as React from 'react'
import { ScrollView, View, ViewStyle } from 'react-native'

export interface StoryProps {
  children?: React.ReactNode
}

const Root: ViewStyle = { flex: 1 }

export function Story(props: StoryProps) {
  return (
    <View style={Root}>
      <ScrollView>{props.children}</ScrollView>
    </View>
  )
}

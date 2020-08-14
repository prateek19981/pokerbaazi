import * as React from 'react'
import { ViewStyle, StyleSheet, View } from 'react-native'

export interface StoryProps {
  children?: React.ReactNode
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,
})

export function Story(props: StoryProps) {
  return (
    <View style={styles.Container}>
      {props.children}
    </View>
  )
}

import * as React from 'react'
import { ScrollView, StyleSheet, ViewStyle } from 'react-native'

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
    <ScrollView style={styles.Container}>
      {props.children}
    </ScrollView>
  )
}

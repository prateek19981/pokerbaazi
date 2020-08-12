import * as React from 'react'
import { ScrollView, ViewStyle, StyleSheet } from 'react-native'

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
    <ScrollView contentContainerStyle={styles.Container}>
      {props.children}
    </ScrollView>
  )
}

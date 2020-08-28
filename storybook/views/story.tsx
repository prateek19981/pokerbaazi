import * as React from 'react'
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native'
import { colors } from '@theme'

export interface StoryProps {
  children?: React.ReactNode
  nonScrollableChildren?: React.ReactNode
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
})

export function Story(props: StoryProps) {
  return (
    <View style={styles.Container}>
      <ScrollView style={styles.Container}>{props.children}</ScrollView>
      {props.nonScrollableChildren}
    </View>
  )
}

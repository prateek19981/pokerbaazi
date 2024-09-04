import React, { JSX } from 'react'
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native'
import { colors } from '@theme'

export interface StoryProps {
  children?: React.ReactNode
  isScrollable?: boolean
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle
})

export const Story = (props: StoryProps): JSX.Element => {

  const { isScrollable = true } = props

  const Container = isScrollable ? ScrollView : View

  return <Container style={styles.Container}>{props.children}</Container>
}

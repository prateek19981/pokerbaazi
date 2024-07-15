import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity, ViewStyle, TextStyle, StyleProp } from 'react-native'

import { colors } from '@theme'

const styles = StyleSheet.create({

  Container: {
    width: '100%',
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  } as ViewStyle,

  Button: {
    marginHorizontal: 6,
    marginVertical: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderColor: colors.palette.grayB7,
    borderWidth: 1,
    borderRadius: 5,
  } as ViewStyle,

  ButtonText: {
    fontSize: 18,
  } as TextStyle,

})

export interface TestContainerProps {
  style?: StyleProp<ViewStyle>
  children: React.ReactNode,
}

export const TestContainer: React.FunctionComponent<TestContainerProps> = (props: TestContainerProps) => {
  const {children, style, ...rest} = props
  return (
    <View style={[styles.Container, style]} {...rest}>
      {children}
    </View>
  )
}

export interface TestButtonProps {
  onPress: (() => void) | undefined
  title: string
  color?: string
  style?: StyleProp<ViewStyle>
}

export const TestButton: React.FunctionComponent<TestButtonProps> = (props: TestButtonProps) => {
  const {onPress, title, color = (title === 'Reset') ? 'red' : 'black', style, ...rest} = props
  return (
    <TouchableOpacity style={[styles.Button, style]} onPress={onPress} {...rest}>
      <Text style={[styles.ButtonText, {color: color}]}>{title}</Text>
    </TouchableOpacity>
  )
}

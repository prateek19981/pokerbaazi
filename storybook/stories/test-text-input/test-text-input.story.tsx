import * as React from 'react'
import { TextInput, Text, View, StyleSheet, ViewStyle, TextStyle, Pressable } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useCallback, useRef, useState } from 'react'
import { styles } from './test-text-input.styles'

declare const module

storiesOf('Test Text Input Story', module).add('Test Text Input Story', () => {
  const [text, setText] = useState<string>('Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos, soluta.Lorem ipsum dolor sit amet.ipsum dolor sit amet')
  const textInput = useRef<TextInput>(null)

  const handleAddText = (message: string) => {
    setText(message)
  }

  const resetText = () => {
    setText('')
    textInput.current.setNativeProps({ text: '' })
  }

  const onTextLayout = useCallback(
    e => {
      let message = ''

      const lines = e.nativeEvent.lines

      if (e.nativeEvent.lines.length > 2) {
        message += lines[0].text
        message += lines[1].text.substring(0, lines[1].text.length - 10).replace(/\s*$/, '') + '... :('
      } else message = text

      message && textInput.current.setNativeProps({ text: message })
    },
    [text],
  )

  return (
    <Story>
      <UseCase>
        <Text style={styles.StoryDescription}>
          This story is for creating text and text input which have same stlying across both Android and iOS platform.
        </Text>
        <View style={styles.Wrapper}>
          <View style={styles.Container}>
            <TextInput
              ref={textInput}
              pointerEvents={'none'}
              editable={false}
              multiline={true}
              scrollEnabled={false}
              style={styles.MessageTextInput}
              underlineColorAndroid={null}
              textAlignVertical={'center'}
            />
            <Text style={styles.Description}>Text input</Text>
          </View>
          <View style={styles.Container}>
            <Text style={styles.MessageText} onTextLayout={onTextLayout}>
              {text}
            </Text>
            <Text style={styles.Description}>Text</Text>
          </View>
        </View>
        <Pressable
          style={styles.AddText}
          onPress={() => {
            handleAddText('Hello Guys ! ')
          }}
        >
          <Text style={styles.ButtonText}>Add Text</Text>
        </Pressable>
        <Pressable style={styles.Reset} onPress={resetText}>
          <Text style={styles.ButtonText}>Reset</Text>
        </Pressable>
      </UseCase>
    </Story>
  )
})

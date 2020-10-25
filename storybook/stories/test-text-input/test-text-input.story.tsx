import * as React from 'react'
import { TextInput, Text, View, StyleSheet, ViewStyle, TextStyle, Pressable } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useCallback, useRef, useState } from 'react'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

declare const module

const styles = StyleSheet.create({
  Container: {
    marginBottom: 20,
    backgroundColor: colors.palette.red4E,
  } as ViewStyle,

  MessageTextInput: {
    // width: 35,
    // height: 22,
    color: colors.palette.whiteFF,
    fontSize: Device.isIOS ? 7.5 : 7.5,
    // backgroundColor: colors.palette.goldFB,
    marginHorizontal: Device.isIOS ? 4 : 5.3,
    paddingHorizontal: 0,
    paddingTop: Device.isIOS ? 8 : 0,
    paddingBottom: Device.isIOS ? 8 : 0,
    includeFontPadding: false,
    textAlignVertical: 'center',
  } as TextStyle,

  MessageText: {
    minWidth: 35,
    minHeight: 22,
    color: colors.palette.whiteFF,
    fontSize: Device.isIOS ? 8 : 7.5,
    // backgroundColor: colors.palette.goldFB,
    marginHorizontal: Device.isIOS ? 4 : 7.8,
    paddingHorizontal: 0,
    paddingTop: Device.isIOS ? 8 : 7,
    paddingBottom: Device.isIOS ? 8 : 7,
    includeFontPadding: false,
    textAlignVertical: 'center',
  } as TextStyle,

  Reset: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.red4E,
    margin: 5,
  } as TextStyle,

  AddText: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green32,
    margin: 5,
  } as TextStyle,

  Wrapper: {
    borderWidth: 1,
    marginBottom: 10,
    justifyContent: 'space-around',
  } as ViewStyle,

  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: fonts.regular,
    marginBottom: 20,
  } as TextStyle,

  Description: {
    color: colors.palette.black,
    textAlign: 'center',
    margin: 10,
    backgroundColor: colors.palette.whiteFF,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.whiteFF,
  } as TextStyle,
})

storiesOf('Test Text Input Story', module).add('Test Text Input Story', () => {
  const [text, setText] = useState<string>('Hello everyone!')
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

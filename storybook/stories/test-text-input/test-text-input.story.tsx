import * as React from 'react'
import { TextInput, TouchableOpacity, Text } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useState } from 'react'
import { colors } from '@theme'
import { Device } from '@utils'

declare const module

storiesOf('Test Text Input Story', module).add('Test Text Input Story', () => {

  const [text, setText] = useState('')

  const handleContentSizeChange = (e) => {
    console.log(Device.isIOS ? 'iOS' : 'Android', JSON.stringify(e.nativeEvent.contentSize))
  }

  const handleAddText = (e) => {
    setText((text.replace(/\.\.\.$/, '') + ' even more text...').trim())
  }

  const textInputStyle = {
    backgroundColor: colors.palette.red4E,
    color: colors.palette.black,
    paddingHorizontal: 4,
    paddingTop: Device.isIOS ? 8 : 7,
    paddingBottom: Device.isIOS ? 8 : 7,
    height: 50,

  }
  return (
    <Story>
      <UseCase>
        <TextInput
          pointerEvents={'none'}
          caretHidden={true}
          editable={false}
          multiline={true}
          scrollEnabled={false}
          value={text}
          style={textInputStyle}
          underlineColorAndroid={null}
          textAlignVertical={'top'}
          onContentSizeChange={handleContentSizeChange}
        />
        <TouchableOpacity onPress={handleAddText}>
          <Text>Add Text</Text>
        </TouchableOpacity>
      </UseCase>
    </Story>
  )
})

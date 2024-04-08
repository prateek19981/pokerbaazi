import React, { memo } from 'react'
import { TextInput } from 'react-native'
import { styles } from './raise-a-bug-description-input-box.styles'
import { translate } from '@translate'
import { colors } from '@theme'
import { CustomFastText, CustomView } from '@components'
import { MAX_CHARACTERS_ALLOWED } from '@constants'

interface RaiseABugDescriptionInputBoxProps {
  description: string
  onChangeText: FunctionType
  characterCount: number
}

export const RaiseABugDescriptionInputBox = memo((props: RaiseABugDescriptionInputBoxProps) => {
  const { description, onChangeText } = props
  return (
    <CustomView style={styles.Container}>
      <CustomFastText style={styles.DescriptionTitle}>
        { translate(`raiseABug.descriptionTitle`)}
        <CustomFastText style={styles.RedAsterisk}>{translate(`raiseABug.asterisk`)}</CustomFastText>
      </CustomFastText>
      <TextInput
        style={styles.BugDescriptionInput}
        value={description}
        onChangeText={onChangeText}
        multiline={true}
        maxLength={MAX_CHARACTERS_ALLOWED}
        underlineColorAndroid='transparent'
        placeholder={translate(`raiseABug.startTyping`)}
        placeholderTextColor={colors.palette.gre7A7}
        textAlignVertical={'top'}
        numberOfLines={10}
        autoCorrect={false}
        autoComplete={'off'}
      />
      <CustomView style={styles.CharacterCountContainer}>
        <CustomFastText style={styles.MinCount}>{translate(`raiseABug.minCharsAllowed`)}</CustomFastText>
        <CustomFastText style={styles.Count}>{`${description.length}/${MAX_CHARACTERS_ALLOWED}`}</CustomFastText>
      </CustomView>
    </CustomView>
  )
})

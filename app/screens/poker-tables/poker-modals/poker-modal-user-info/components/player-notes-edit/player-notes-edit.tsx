import React, { memo, useCallback, useRef, useState } from 'react'
import { PlayerNotesEditProps } from './player-notes-edit.props'
import { styles } from './player-notes-edit.styles'
import { Pressable, TextInput, View } from 'react-native'
import { CustomText, CustomTextInput, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { EMPTY_NOTES_PLACEHOLDER } from '../../poker-modal-user-info.props'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { delay } from '@utils'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)
export const PlayerNotesEdit = memo((props: PlayerNotesEditProps) => {

  const {
    noteData,
    onCancelPress,
    onSavePress,
    username
  } = props

  const noteTextRef = useRef<TextInput>(null)
  const [noteText, onChangeNoteText] = useState<string>(noteData.note)

  const onSave = useCallback(() => {
    onSavePress(noteText)
  }, [noteText])

  const onElseWherePress = useRef(async () => {
    await delay(100)
    noteTextRef.current?.blur()
    await delay(100)
    noteTextRef.current?.focus()
  }).current

  return (
    <CustomTouchableOpacity style={styles.OuterContainer} onPress={onCancelPress} activeOpacity={1}>
      <AnimatedPressable style={styles.NotesInputContainer} entering={FadeInDown} onPress={onElseWherePress}>
        <View style={styles.NotesHeader}>
          <CustomText style={styles.UserDetailText}>{username}</CustomText>
        </View>
        <View style={styles.NotesTextInput} pointerEvents={'none'}>
          <CustomTextInput
            ref={noteTextRef}
            multiline={true}
            autoFocus={true}
            maxLength={250}
            placeholder={EMPTY_NOTES_PLACEHOLDER}
            style={styles.Input}
            placeholderTextColor={colors.palette.grey83}
            onChangeText={onChangeNoteText}
            value={noteText}
            underlineColorAndroid={null}
          />
        </View>

        <CustomText style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</CustomText>

        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity onPress={onCancelPress} style={[styles.CancelButton, styles.CancelSaveButton]}>
            <CustomText style={styles.ButtonText}>Cancel</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onSave} style={[styles.SaveButton, styles.CancelSaveButton]}>
            <CustomText style={styles.ButtonText}>Save</CustomText>
          </CustomTouchableOpacity>
        </View>
      </AnimatedPressable>
    </CustomTouchableOpacity>
  )
})

import { CustomFastText, CustomTextInput, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'
import { delay } from '@utils'
import React, { memo, useCallback, useRef, useState } from 'react'
import { Pressable, TextInput, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { EMPTY_NOTES_PLACEHOLDER } from '../../poker-modal-user-info.props'
import { IPlayerNote } from '../../poker-modal-user-info.utils'
import { styles } from './player-notes-edit.styles'

export interface PlayerNotesEditProps {
  noteData: IPlayerNote
  onCancelPress: () => void
  onSavePress: (value: string) => void
  username: string
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)
export const PlayerNotesEdit = memo((props: PlayerNotesEditProps) => {
  const { noteData, onCancelPress, onSavePress, username } = props

  const noteTextRef = useRef<TextInput>(null)
  const [noteText, onChangeNoteText] = useState<string>(noteData.note)

  const onSave = useCallback(() => {
    onSavePress(noteText?.trim?.())
  }, [noteText])

  const onElseWherePress = useRef(async () => {
    await delay(100)
    noteTextRef.current?.blur()
    await delay(100)
    noteTextRef.current?.focus()
  }).current

  return (
    <SwipeModal
      tag={'PlayerNotesEdit'}
      isVisible={true}
      showHeader={false}
      onBackdropPress={onCancelPress}
      onModalHide={onCancelPress}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
    >
      <AnimatedPressable style={styles.NotesInputContainer} entering={FadeInDown} onPress={onElseWherePress}>
        <View style={styles.NotesHeader}>
          <CustomFastText style={styles.UserDetailText}>{username}</CustomFastText>
        </View>
        <View style={styles.NotesTextInput}>
          <CustomTextInput
            ref={noteTextRef}
            multiline={true}
            autoFocus={true}
            maxLength={250}
            placeholder={EMPTY_NOTES_PLACEHOLDER}
            style={styles.Input}
            placeholderTextColor={colors.palette.gre7A7}
            onChangeText={onChangeNoteText}
            value={noteText}
            underlineColorAndroid={colors.palette.transparent}
          />
        </View>

        <CustomFastText style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</CustomFastText>

        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity onPress={onCancelPress} style={[styles.CancelButton, styles.CancelSaveButton]}>
            <CustomFastText style={styles.ButtonText}>Cancel</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onSave} style={[styles.SaveButton, styles.CancelSaveButton]}>
            <CustomFastText style={styles.ButtonText}>Save</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      </AnimatedPressable>
    </SwipeModal>
  )
})

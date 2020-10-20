import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef } from 'react'
import { CardView, SwipeModal } from '@components'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-opponent.styles'
import { prop } from 'ramda'
import { colors } from '@theme'

interface NotesInputProps {
  showPlayerInfo: any
  setPlayerNote: any
  playerNotesHandler: any
  playerNoteRef: any
}

export const NotesInput = memo(
  forwardRef((props: NotesInputProps, ref) => {
    const { showPlayerInfo, setPlayerNote, playerNotesHandler, playerNoteRef } = props

    const notesInputModalRef = useRef(null)
    const userNameRef = useRef(null)

    const setUserName = useRef(setUserName => {
      userNameRef.current.setNativeProps({ text: setUserName })
    }).current

    useImperativeHandle(ref, () => ({
      show: notesInputModalRef.current.show,
      hide: notesInputModalRef.current.hide,
      setUserName,
    }))

    return (
      <SwipeModal
        ref={notesInputModalRef}
        onBackdropPress={() => {
          playerNoteRef.current.blur()
          showPlayerInfo()
        }}
        onModalShow={() => playerNoteRef.current.focus()}
        showHeader={false}
        enableSwipe={false}
        inOutAnimation={'fade'}
        animationInDuration={75}
        animationOutDuration={75}
        tag={'PokerModalOpponent NotesInput'}
      >
        <View style={styles.NotesInputContainer}>
          <View style={styles.NotesHeader}>
            <TextInput ref={userNameRef} style={styles.UserDetailText} />
          </View>
          <TouchableOpacity activeOpacity={1} style={styles.NotesTextInput}>
            <TextInput
              ref={playerNoteRef}
              multiline={true}
              // autoFocus={true}
              maxLength={250}
              placeholder={'Type here for player notes'}
              style={styles.Input}
              placeholderTextColor={colors.palette.grey83}
              onChangeText={setPlayerNote}
            />
          </TouchableOpacity>
          <Text style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</Text>

          <View style={styles.ButtonContainer}>
            <TouchableOpacity activeOpacity={0.6} onPress={showPlayerInfo}>
              <CardView style={styles.CancelButton}>
                <Text style={styles.ButtonText}>Cancel</Text>
              </CardView>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.6} style={styles.SaveContainer} onPress={playerNotesHandler}>
              <CardView style={styles.SaveButton}>
                <Text style={styles.ButtonText}>Save</Text>
              </CardView>
            </TouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)

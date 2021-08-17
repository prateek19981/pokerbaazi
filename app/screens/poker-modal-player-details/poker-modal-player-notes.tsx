import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { KeyboardAvoidingView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'

import { CardView, SwipeModal } from '@components'
import { colors } from '@theme'
import { Sentry } from '@services'
import { config } from '@config'

import { styles } from './poker-modal-player-details.styles'

interface NotesInputProps {
  showPlayerInfo: any
  setPlayerNote: any
  playerNotesHandler: any
  playerNoteRef: any
}
interface NotesInputRef {
  show: () => void,
  hide: () => void,
  setUserName: (name: string) => void
}

export const NotesInput = memo(
  forwardRef((props: NotesInputProps, ref: ForwardedRef<NotesInputRef>) => {
    const { showPlayerInfo, setPlayerNote, playerNotesHandler, playerNoteRef } = props

    const notesInputModalRef = useRef(null)
    const userNameRef = useRef(null)

    const setUserName = useRef(setUserName => userNameRef.current.setNativeProps({ text: setUserName })).current

    const show = useRef(() => {
      StatusBar.setHidden(false)
      if (!notesInputModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-notes, method: show, ref: notesInputModalRef, refValue: ${notesInputModalRef}`)
      }
      notesInputModalRef.current && notesInputModalRef.current.show()
    }).current

    const hide = useRef(() => {
      StatusBar.setHidden(true)
      if (!notesInputModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-notes, method: hide, ref: notesInputModalRef, refValue: ${notesInputModalRef}`)
      }
      notesInputModalRef.current && notesInputModalRef.current.hide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setUserName }))

    const closeModal = () => {
      playerNoteRef.current.blur()
      showPlayerInfo()
    }

    return (
      <SwipeModal
        ref={notesInputModalRef}
        onBackdropPress={closeModal}
        onModalShow={() => playerNoteRef.current.focus()}
        showHeader={false}
        enableSwipe={false}
        inOutAnimation={'fade'}
        animationInDuration={75}
        animationOutDuration={75}
        tag={'PokerModalPlayerDetails NotesInput'}
        avoidKeyboard={true}
        contentContainerStyle={{ flex: 1 }}
        animatedContainerStyle={{ flex: 1 }}
      >
        <KeyboardAvoidingView style={{ flex: 1 }} >
          <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={closeModal}>
            <View style={styles.NotesInputContainer}>
              <View style={styles.NotesHeader}>
                <TextInput
                  ref={userNameRef}
                  style={styles.UserDetailText}
                  editable={false}
                  pointerEvents={'none'}
                  underlineColorAndroid={null}
                />
              </View>

              <TouchableOpacity activeOpacity={1} style={styles.NotesTextInput}>
                <TextInput
                  ref={playerNoteRef}
                  multiline={true}
                  maxLength={250}
                  placeholder={'Type here for player notes'}
                  style={styles.Input}
                  placeholderTextColor={colors.palette.grey83}
                  onChangeText={setPlayerNote}
                  underlineColorAndroid={null}
                />
              </TouchableOpacity>

              <Text style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</Text>

              <View style={styles.ButtonContainer}>
                <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={closeModal}>
                  <CardView style={styles.CancelButton}>
                    <Text style={styles.ButtonText}>Cancel</Text>
                  </CardView>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.SaveContainer}
                  onPress={() => {
                    playerNoteRef.current.blur()
                    playerNotesHandler()
                  }}>
                  <CardView style={styles.SaveButton}>
                    <Text style={styles.ButtonText}>Save</Text>
                  </CardView>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SwipeModal>
    )
  }),
)

import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { KeyboardAvoidingView, StatusBar, View } from 'react-native'

import { CardView, CustomText, CustomTextInput, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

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
      notesInputModalRef.current?.show()
    }).current

    const hide = useRef(() => {
      StatusBar.setHidden(true)
      notesInputModalRef.current?.hide()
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
        contentContainerStyle={styles.Flex}
        animatedContainerStyle={styles.Flex}
      >
        <KeyboardAvoidingView style={styles.Flex} >
          <CustomTouchableOpacity style={styles.Flex} activeOpacity={1} onPress={closeModal}>
            <View style={styles.NotesInputContainer}>
              <View style={styles.NotesHeader}>
                <CustomTextInput
                  ref={userNameRef}
                  style={styles.UserDetailText}
                  editable={false}
                  pointerEvents={'none'}
                  underlineColorAndroid={null}
                />
              </View>

              <CustomTouchableOpacity activeOpacity={1} style={styles.NotesTextInput}>
                <CustomTextInput
                  ref={playerNoteRef}
                  multiline={true}
                  maxLength={250}
                  placeholder={'Type here for player notes'}
                  style={styles.Input}
                  placeholderTextColor={colors.palette.grey83}
                  onChangeText={setPlayerNote}
                  underlineColorAndroid={null}
                />
              </CustomTouchableOpacity>

              <CustomText style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</CustomText>

              <View style={styles.ButtonContainer}>
                <CustomTouchableOpacity onPress={closeModal}>
                  <CardView style={styles.CancelButton}>
                    <CustomText style={styles.ButtonText}>Cancel</CustomText>
                  </CardView>
                </CustomTouchableOpacity>

                <CustomTouchableOpacity
                  style={styles.SaveContainer}
                  onPress={() => {
                    playerNoteRef.current.blur()
                    playerNotesHandler()
                  }}>
                  <CardView style={styles.SaveButton}>
                    <CustomText style={styles.ButtonText}>Save</CustomText>
                  </CardView>
                </CustomTouchableOpacity>
              </View>
            </View>
          </CustomTouchableOpacity>
        </KeyboardAvoidingView>
      </SwipeModal>
    )
  }),
)

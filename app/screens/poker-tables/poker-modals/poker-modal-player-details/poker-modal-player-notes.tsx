import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { StatusBar, View } from 'react-native'
import { CustomKeyboardAvoidingView, CustomPressable, CustomText, CustomTextInput, ModalType, SwipeModal } from '@components'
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

    const closeModal = useRef(() => {
      playerNoteRef.current.blur()
      showPlayerInfo()
    }).current

    const onModalShow = useRef(() => {
      playerNoteRef?.current?.focus()
    }).current

    const onSavePress = useRef(() => {
      playerNoteRef?.current?.blur()
      playerNotesHandler()
    }).current

    return (
      <SwipeModal
        ref={notesInputModalRef}
        onBackdropPress={closeModal}
        onModalShow={onModalShow}
        showHeader={false}
        tag={'PokerModalPlayerDetails NotesInput'}
        avoidKeyboard={true}
        contentContainerStyle={styles.Flex}
        modalType={ModalType.NON_ANIMATED}
      >
        <CustomKeyboardAvoidingView style={styles.Flex}>
          <CustomPressable animated={false} style={styles.Flex} onPress={closeModal}>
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

              <CustomPressable animated={false} style={styles.NotesTextInput}>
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
              </CustomPressable>

              <CustomText style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</CustomText>

              <View style={styles.ButtonContainer}>
                <CustomPressable useRn={true} onPress={closeModal} style={[styles.CancelButton, styles.CancelSaveButton]}>
                  <CustomText style={styles.ButtonText}>Cancel</CustomText>
                </CustomPressable>
                <CustomPressable useRn={true} onPress={onSavePress} style={[styles.SaveButton, styles.CancelSaveButton]}>
                  <CustomText style={styles.ButtonText}>Save</CustomText>
                </CustomPressable>
              </View>
            </View>
          </CustomPressable>
        </CustomKeyboardAvoidingView>
      </SwipeModal>
    )
  }),
)

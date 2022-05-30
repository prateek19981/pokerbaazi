import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  Platform,
  KeyboardAvoidingView,
  TouchableOpacity,
} from 'react-native'
import { BetterInput, Button, CustomImage } from '@components'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import { images } from '@utils'
import { styles } from './username-nudge.styles'
import { useStores } from '@models'

interface Props {
  handleUpdateUsername: (username: string) => void,
  isLoading: boolean,
  isVisible: boolean,
  setIsVisible: () => void
  usernameErrorMessage: string
  setUsernameErrorMessage: (text) => void
}

export const UsernameNudge = (props: Props) => {
  const { handleUpdateUsername, isLoading = false, isVisible = true, setIsVisible, usernameErrorMessage = '', setUsernameErrorMessage } = props
  const store = useStores()
  const { userNickname = '' } = store.AuthStore
  const [newUsername, setNewUsername] = useState('')

  useEffect(() => {
    if (userNickname) {
      setNewUsername(userNickname)
    }
  }, [userNickname])

  const handleUsernameChange = (text) => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setNewUsername(text)
      if( text.length < 5 ) {
        setUsernameErrorMessage('Minimum 5 characters are required in Username')
      }else{
        setUsernameErrorMessage('')
      }
    }
  }

  const updateUsername = () => {
    setIsVisible()
    handleUpdateUsername(newUsername)
  }

  const updateSystemUsername = () => {
    setIsVisible()
    handleUpdateUsername(userNickname)
  }

  return (
    <View style={styles.Container}>
      <Modal isVisible={isVisible} style={styles.ModalContainer}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.Container} >
          <View style={styles.ContainerContent}>
            <View style={styles.ViewContainer}>
              <Text style={styles.ChangeUsernameText}>
                Change Your Username
              </Text>
              <View style={styles.AlertContainer}>
                <CustomImage source={images['username_alert']} style={styles.AlertImage} />
                <Text style={styles.AlertText}>
                  Last chance to update your username
                </Text>
              </View>
              <View style={styles.InputContainer}>
                <BetterInput
                  placeholder={'Username'}
                  keyboardType={'email-address'}
                  value={newUsername}
                  returnKeyType={'next'}
                  descriptiveText="Max. 15 characters, No special characters "
                  onChangeText={handleUsernameChange}
                  onSubmitEditing={() => console.log("")}
                  autoFocus={true}
                  editable={!isLoading}
                  placeholderStyle={{
                    color: colors.palette.grey909
                  }}
                  errorText={usernameErrorMessage}
                  isError={usernameErrorMessage}
                />
              </View>
              <View style={styles.NoteContainer}>
                <CustomImage source={images['image_info']} style={styles.NoteImage} />
                <Text style={styles.NoteText}>
                  Please note that you can change your username only once. New username will be updated in your next table session.
                </Text>
              </View>
              <View style={styles.InputContainer}>
                <Button
                  title="Save New Username"
                  type="solid"
                  raised={true}
                  disabled={!newUsername || isLoading || newUsername === userNickname || !!usernameErrorMessage}
                  buttonStyle={styles.NextButtonContainer}
                  disabledStyle={styles.NextButtonContainerDisabled}
                  titleStyle={styles.NextText}
                  onPress={updateUsername}
                  loading={isLoading}
                  disabledTitleStyle={styles.DisabledTitleStyle}
                />
                <TouchableOpacity activeOpacity={0.7} onPress={updateSystemUsername} style={styles.ContinueButtonContainer}>
                  <Text style={styles.ContinueButtonText}>
                    Continue With System Username
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  )
}

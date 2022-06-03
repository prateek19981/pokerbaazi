import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native'
import { BetterInput, Button, CustomImage, SwipeModal } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { styles } from './username-nudge.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface Props {
}

export const UsernameNudge = observer((props: Props) => {
  const store = useStores()
  const { userNickname = '' } = store.AuthStore
  const [newUsername, setNewUsername] = useState('')

  const { 
    userNameDetails, 
    usernameErrorMessage, 
    setUsernameErrorMessage,
    isUpdateUsernameModalVisible: isVisible,
    setIsUpdateUsernameModalVisible: setIsVisible,
    isUpdateUsernameLoading: isLoading,
    setNewUsername: setUsername,
    setUsernameUpdateConfirmationVisible,
    isUsernameUpdateConfirmationVisible
  } = store.UserStore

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

  const handleUpdateUsername = (newUsername) => {
    setUsername(newUsername)
    setUsernameUpdateConfirmationVisible(true)
  }

  const updateUsername = () => {
    setIsVisible(false)
    handleUpdateUsername(newUsername)
  }

  const updateSystemUsername = () => {
    setIsVisible(false)
    handleUpdateUsername(userNickname)
  }

  const onModalHide = () => {
  }  
  
  return (
    <>
    {!userNameDetails?.isChanged && userNameDetails?.sessionCount === 3 && isVisible && !isUsernameUpdateConfirmationVisible ?
          <SwipeModal 
          isVisible={isVisible}
          enableSwipe={false}
          onBackdropPress={onModalHide}
          slideDirection={'bottom'}
          onModalHide={onModalHide}
          animationOffset={-500}
          showHeader={false}
          avoidKeyboard={true}
          containerStyle={styles.Container}
        >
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
                  maxLength={15}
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
        </SwipeModal> : null
      }
    </>
  )
})

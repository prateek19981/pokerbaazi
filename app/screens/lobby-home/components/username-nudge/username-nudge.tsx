import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, Button, CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { useStores } from '@models'

import { styles } from './username-nudge.styles'

export const UsernameNudge = observer(() => {
  const store = useStores()
  const [newUsername, setNewUsername] = useState('')

  const { userNickname = '' } = store.AuthStore
  const {
    userNameDetails,
    usernameErrorMessage,
    isUpdateUsernameModalVisible,
    isUpdateUsernameLoading,
    isUsernameUpdateConfirmationVisible
  } = store.UserStore

  const showUsernameUpdateModal = !userNameDetails?.isChanged && userNameDetails?.sessionCount === 3 && isUpdateUsernameModalVisible && !isUsernameUpdateConfirmationVisible

  useEffect(() => {
    if (userNickname) {
      setNewUsername(userNickname)
    }
  }, [userNickname])

  const handleUsernameChange = (text) => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setNewUsername(text)
      if (text.length < 5) {
        store.UserStore.setUsernameErrorMessage('Minimum 5 characters are required in Username')
      } else {
        store.UserStore.setUsernameErrorMessage('')
      }
    }
  }

  const handleUpdateUsername = (newUsername) => {
    store.UserStore.setNewUsername(newUsername)
    store.UserStore.setUsernameUpdateConfirmationVisible(true)
  }

  const updateUsername = () => {
    store.UserStore.setIsUpdateUsernameModalVisible(false)
    handleUpdateUsername(newUsername)
  }

  const updateSystemUsername = () => {
    store.UserStore.setIsUpdateUsernameModalVisible(false)
    handleUpdateUsername(userNickname)
  }

  return (
    <>
    {
      showUsernameUpdateModal
        ? <SwipeModal
          isVisible={true}
          enableSwipe={false}
          slideDirection={'bottom'}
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
                  returnKeyType={'done'}
                  descriptiveText="Max. 15 characters, No special characters "
                  onChangeText={handleUsernameChange}
                  autoFocus={true}
                  editable={!isUpdateUsernameLoading}
                  placeholderStyle={{ color: colors.palette.grey909 }}
                  isError={usernameErrorMessage}
                  maxLength={15}
                />
                <Text style={styles.ErrorText} numberOfLines={2}>{usernameErrorMessage}</Text>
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
                  disabled={!newUsername || isUpdateUsernameLoading || newUsername === userNickname || !!usernameErrorMessage}
                  buttonStyle={styles.NextButtonContainer}
                  disabledStyle={styles.NextButtonContainerDisabled}
                  titleStyle={styles.NextText}
                  onPress={updateUsername}
                  loading={isUpdateUsernameLoading}
                  disabledTitleStyle={styles.DisabledTitleStyle}
                />
                <CustomTouchableOpacity onPress={updateSystemUsername} style={styles.ContinueButtonContainer}>
                  <Text style={styles.ContinueButtonText}>
                    Continue With System Username
                  </Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </SwipeModal> : null
      }
    </>
  )
})

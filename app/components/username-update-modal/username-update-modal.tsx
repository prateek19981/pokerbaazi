import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { images } from '@utils'
import { useStores } from '@models'

import { BetterInput } from '../better-input'
import { Button } from '../rn-elements'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '../swipe-modal'

import { makeStyles } from './username-update-modal.styles'

export const UsernameUpdateModal = observer(() => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [newUsername, setNewUsername] = useState('')
  const [isCheckingUserName, setCheckingUserName] = useState(false)

  const { userNickname = '' } = store.AuthStore

  const {
    userNameDetails,
    usernameErrorMessage,
    isUpdateUsernameModalVisible,
    isUpdateUsernameLoading,
    isUsernameUpdateConfirmationVisible
  } = store.UserStore

  const showUsernameUpdateModal = userNickname && !userNameDetails?.isChanged && userNameDetails.sessionCount === 3 && isUpdateUsernameModalVisible && !isUsernameUpdateConfirmationVisible

  const updateUsername = (username = userNickname) => {
    store.UserStore.setNewUsername(username)
    store.UserStore.setUsernameUpdateConfirmationVisible(true)
  }

  const checkUsernameAvailability = async () => {
    setCheckingUserName(true)
    const result = await store.UserStore.isUsernameAvailable(newUsername)
    setCheckingUserName(false)
    if (result.error) {
      store.UserStore.setUsernameErrorMessage(result.error)
    } else {
      store.UserStore.setIsUpdateUsernameModalVisible(false)
      updateUsername(newUsername)
    }
  }

  const handleUsernameChange = useRef((text) => {
    if (text.match(/^[a-zA-Z0-9]*$/)) {
      setNewUsername(text)
      if (text.length < 5) {
        store.UserStore.setUsernameErrorMessage('Minimum 5 characters are required in Username')
      } else {
        store.UserStore.setUsernameErrorMessage('')
      }
    }
  }).current

  useEffect(() => {
    if (userNickname) {
      setNewUsername(userNickname)
    }
  }, [userNickname])

  return (
    <>
    {
      showUsernameUpdateModal
        ? <SwipeModal
          tag={'UsernameUpdateModal'}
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
              <CustomText style={styles.ChangeUsernameText}>Change Your Username</CustomText>
              <View style={styles.AlertContainer}>
                <CustomImage source={images['username_alert']} style={styles.AlertImage} />
                <CustomText style={styles.AlertText}>Last chance to update your username</CustomText>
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
                  placeholderStyle={styles.InputPlaceholder}
                  style={styles.Input}
                  isError={usernameErrorMessage}
                  maxLength={15}
                />
                <CustomText style={styles.ErrorText} numberOfLines={2}>{usernameErrorMessage}</CustomText>
              </View>
              <View style={styles.NoteContainer}>
                <CustomImage source={images['image_info']} style={styles.NoteImage} />
                <CustomText style={styles.NoteText}>
                  Please note that you can change your username only once. New username will be updated in your next table session.
                </CustomText>
              </View>
              <View style={styles.InputContainer}>
                <Button
                  title="Save New Username"
                  type="solid"
                  raised={true}
                  disabled={!newUsername || isUpdateUsernameLoading || isCheckingUserName || newUsername === userNickname || !!usernameErrorMessage}
                  buttonStyle={styles.NextButtonContainer}
                  disabledStyle={styles.NextButtonContainerDisabled}
                  titleStyle={styles.NextText}
                  onPress={checkUsernameAvailability}
                  loading={isUpdateUsernameLoading || isCheckingUserName}
                  disabledTitleStyle={styles.DisabledTitleStyle}
                />
                <CustomTouchableOpacity onPress={() => updateUsername()} style={styles.ContinueButtonContainer}>
                  <CustomText style={styles.ContinueButtonText}>
                    Continue With System Username
                  </CustomText>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </SwipeModal> : null
      }
    </>
  )
})

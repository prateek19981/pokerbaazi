import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { translate } from '@translate'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { SwipeModal } from '../swipe-modal'

import OrangeInfoIcon from './assets/orange-info-icon.svg'

import { styles } from './username-update-confirmation-modal.styles'

export const UsernameUpdateConfirmationModal = observer(() => {

  const store = useStores()

  const { isUsernameUpdateConfirmationVisible, newUsername } = store.UserStore

  const header = translate('userProfile.updateUsername') + ` "${newUsername}"`
  const note = translate("userProfile.updateUsernameNote")

  const onCancelPress = () => {
    store.UserStore.setUsernameUpdateConfirmationVisible(false)
    store.UserStore.setIsUpdateUsernameModalVisible(true)
  }

  const onConfirmPress = async () => {
    store.UserStore.setUsernameUpdateConfirmationVisible(false)
    store.UserStore.setIsUpdateUsernameLoading(true)
    const resp = await store.UserStore.updateProfileDetails("screenId", {
      username: newUsername
    })

    store.AuthStore.setIsUpdateUsernameLoading(false)
    if (resp?.error) {
      store.AuthStore.setIsUpdateUsernameModalVisible(true)
      store.AuthStore.setUsernameErrorMessage(resp?.error)
    } else {
      store.AuthStore.changeUserNameStatusDetails()
      store.AuthStore.saveUsername(newUsername)
    }
  }

  const buttons = [
    {
      actionText: 'CANCEL',
      onPress: onCancelPress,
      style: { button: styles.CancelButton, text: styles.CancelButtonText }
    },
    {
      actionText: 'YES, SAVE',
      onPress: onConfirmPress,
    },
  ]

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      } })()
  }, [])

  return (
    <SwipeModal
      enableSwipe={false}
      isVisible={isUsernameUpdateConfirmationVisible}
      slideDirection={'top'}
      animationOffset={-500}
      showHeader={false}
    >
      <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
          <OrangeInfoIcon height={76} width={76}/>
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{header}</Text>
            { note ? <View style={styles.NoteContainer}><Text style={styles.NoteText}>{note}</Text></View> : null }
            <View style={styles.ButtonWrapper}>

              {
                buttons.map(({ actionText, onPress, style }, index) => {
                  const { button, text } = style || {}
                  return (
                    <CustomTouchableOpacity key={actionText} onPress={onPress} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
                      <Text style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</Text>
                    </CustomTouchableOpacity>
                  )
                })
              }
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
})

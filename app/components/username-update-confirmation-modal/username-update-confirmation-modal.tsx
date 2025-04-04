import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { translate } from '@translate'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'

import OrangeInfoIcon from './assets/orange-info-icon.svg'

import { styles } from './username-update-confirmation-modal.styles'

export const UsernameUpdateConfirmationModal = observer(() => {

  const store = useStores()

  const { isUsernameUpdateConfirmationVisible, newUsername } = store.UserStore

  const header = translate('userProfile.updateUsername') + ` "${newUsername}"`
  const note = translate('userProfile.updateUsernameNote')

  const onCancelPress = () => {
    store.UserStore.setUsernameUpdateConfirmationVisible(false)
    store.UserStore.setIsUpdateUsernameModalVisible(true)
  }

  const onConfirmPress = async () => {
    store.UserStore.setUsernameUpdateConfirmationVisible(false)
    store.UserStore.setIsUpdateUsernameLoading(true)
    const result = await store.UserStore.updateProfileDetails({ username: newUsername })
    if (result?.error) {
      store.UserStore.setIsUpdateUsernameModalVisible(true)
      store.UserStore.setUsernameErrorMessage(result?.error)
    } else {
      store.AuthStore.saveUsername(newUsername)
    }

    store.UserStore.setIsUpdateUsernameLoading(false)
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
      if (store.PokerTables.isVibrationSelected && isUsernameUpdateConfirmationVisible) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      } })()
  }, [])

  if (!isUsernameUpdateConfirmationVisible) {
    return null
  }

  return (
    <SwipeModal
      tag={'UsernameUpdateConfirmationModal'}
      enableSwipe={false}
      isVisible={true}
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
            <CustomText style={styles.TitleText}>{header}</CustomText>
            { note ? <View style={styles.NoteContainer}><CustomText style={styles.NoteText}>{note}</CustomText></View> : null }
            <View style={styles.ButtonWrapper}>

              {
                buttons.map(({ actionText, onPress, style }, index) => {
                  const { button, text } = style || {}
                  return (
                    <CustomTouchableOpacity key={actionText} onPress={onPress} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
                      <CustomText style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</CustomText>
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

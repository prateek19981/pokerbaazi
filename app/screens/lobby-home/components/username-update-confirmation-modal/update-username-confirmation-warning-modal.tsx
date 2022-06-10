import React, { useEffect } from 'react'
import { View, Text } from 'react-native'

import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { CustomTouchableOpacity, SwipeModal } from '@components'

import OrangeInfoIcon from '../../../../components/toaster/assets/orange-info-icon.svg'

import { styles } from './username-update-confirmation-modal.styles'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'


interface Props {
}

export const UsernameUpdateConfirmationWarningModal: React.FunctionComponent<Props> = observer((props) => {
  const store = useStores()
  const { 
      isUsernameUpdateConfirmationVisible: isVisible,  
      setUsernameUpdateConfirmationVisible: setVisible, 
      setIsUpdateUsernameModalVisible, 
      setIsUpdateUsernameLoading, 
      newUsername, 
      changeUserNameStatusDetails,
      setUsernameErrorMessage
    } = store.UserStore
  const { saveUsername } = store.AuthStore

  console.log(" username====> ", newUsername);
  

  const header= translate('userProfile.updateUsername') + ` "${newUsername}"`
  const note= translate("userProfile.updateUsernameNote")
  const buttons=[
    {
      actionText: 'CANCEL',
      action: () => { setIsUpdateUsernameModalVisible(true) },
      style: { button: styles.CancelButton, text: styles.CancelButtonText }
    },
    {
      actionText: 'YES, SAVE',
      action: async () => {
        setIsUpdateUsernameLoading(true)
        const resp = await store.UserStore.updateProfileDetails("screenId", {
          username: newUsername
        })
                
        setIsUpdateUsernameLoading(false)
        if (resp?.error) {
          setIsUpdateUsernameModalVisible(true)
          setUsernameErrorMessage(resp?.error)
        } else {
          changeUserNameStatusDetails()
          saveUsername(newUsername)
        }
      },
    },
  ]

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      } })()
  }, [])


  const onConfirm = (action = () => {}) => {
    setVisible(false)
    action()
  }
  const onModalHide = () => {
  }

  const ModalContent = () => (
    <View style={styles.Container} >
        <View style={styles.AlertIconContainer}>
            <OrangeInfoIcon height={76} width={76}/>
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TitleText}>{header}</Text>
            {!!note ?
                <View style={styles.NoteContainer}>
                    <Text style={styles.NoteText}>{note}</Text>
                </View> : null
            }
            <View style={styles.ButtonWrapper}>
              {buttons.map(({ actionText, action, style }, index) => {
                const { button, text } = style || {}
                return (
                  <CustomTouchableOpacity key={actionText} onPress={ () => onConfirm(action)} style={[styles.ButtonContainer, index !== 0 && styles.ButtonsBetweenMargin, button]}>
                    <Text style={[styles.ButtonText, text]}>{actionText || 'OKAY'}</Text>
                  </CustomTouchableOpacity>
                )
              })}
            </View>
          </View>
        </View>
      </View>
  )

  return (
    <SwipeModal
      enableSwipe={false}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'top'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
    >
      <ModalContent />
    </SwipeModal>
  )
})

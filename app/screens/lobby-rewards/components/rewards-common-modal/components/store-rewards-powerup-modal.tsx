import React from 'react'
import { View } from 'react-native'

import { colors, Icon } from '@theme'
import { Button, CustomImage, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { images } from '@utils'

import { styles } from './store-reward-modal-ui/store-reward-modal-ui.styles'
import { styles as SwipeModalStyles } from '../rewards-common-modal.styles'

interface StoreRewardModalPowerUpUIProps {
  header?: string
  buttons?: any
  crossIconHandler: (val) => void
  isLoading?: boolean,
  note?: string,
  visible: boolean
}

export const StoreRewardPowerUpModalUI: React.FunctionComponent<StoreRewardModalPowerUpUIProps> = (props) => {

  const { header, crossIconHandler, isLoading, note, visible } = props
  const buttons = props.buttons || []

  const closeModal = () => {
    crossIconHandler(false)
  }

  const onConfirm = (action = () => {}) => {
    action()
  }

  const renderPowerUpContent = () => {
    return (
      <View style={styles.Container}>
        <View style={styles.CrossIconContainer}>
          <CustomTouchableOpacity onPress={closeModal}>
            <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
          </CustomTouchableOpacity>
        </View>
        <View style={styles.InfoContainer}>
          <View style={styles.InfoHeader}>
            {
              header
                ? <CustomText style={styles.TitleText}>{header}</CustomText>
                : null
            }
          </View>
          <View style={styles.PowerUpImage}>
            <CustomImage source={images.image_powerups_reward_icon} style={styles.PowerUp} resizeMode={'contain'} />
          </View>
          {note && <CustomText style={styles.NoteText}>{note}</CustomText>}
          <View style={styles.ButtonWrapper}>
            {buttons.map(({ actionText, action, style }) => {
              const { button, text } = style || {}
              return (
                <View key={actionText} style={styles.VerificationButtonContainer}>
                  <Button
                    title={actionText}
                    type="solid"
                    disabled={actionText === 'Yes' && isLoading}
                    buttonStyle={[styles.ButtonContainer, button]}
                    titleStyle={[styles.ButtonText, text]}
                    onPress={() => onConfirm(action)}
                    loading={actionText === 'Yes' && isLoading}
                  />
                </View>
              )
            })}
          </View>
        </View>
      </View>
    )
  }

  return (
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={SwipeModalStyles.SwipeContentStyle}
      containerStyle={SwipeModalStyles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onBackdropPress={closeModal}
      onModalClosing={closeModal}
      tag={'StoreRewardPowerUpModalUI'}
    >
      <View style={SwipeModalStyles.Container}>
        {renderPowerUpContent()}
      </View>
    </SwipeModal>
  )
}

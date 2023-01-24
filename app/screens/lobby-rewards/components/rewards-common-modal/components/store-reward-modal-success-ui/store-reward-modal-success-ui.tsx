import React, { memo } from 'react'
import { View } from 'react-native'

import { Button, CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'
import { images } from '@utils'

import { styles } from './store-reward-modal-success-ui.styles'

interface StoreRewardModalSuccessUIProps {
  successMessage?: string
  crossIconHandler: (val) => void
}

export const StoreRewardModalSuccessUI: React.FunctionComponent<StoreRewardModalSuccessUIProps> = memo((props) => {

  const { successMessage, crossIconHandler } = props

  const closeModal = () => {
    crossIconHandler(false)
  }

  return (
    <View style={styles.Container}>
      <View style={styles.CrossIconContainer}>
        <CustomTouchableOpacity onPress={closeModal}>
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
        </CustomTouchableOpacity>
      </View>
      <View style={styles.SuccessImageContainer}>
        <CustomImage resizeMode={'contain'} source={images['image_success_reward']} style={styles.SuccessImage} />
      </View>
      <CustomText style={styles.SuccessText}>SUCCESS</CustomText>
      <CustomText style={styles.SuccessSubText}>{successMessage}</CustomText>
      <Button
        title={'Back to Store'}
        type="solid"
        containerStyle={styles.ContinueButtonContainer}
        buttonStyle={styles.ContinueButton}
        titleStyle={styles.ContinueButtonText}
        onPress={closeModal}
      />
    </View>
  )
})

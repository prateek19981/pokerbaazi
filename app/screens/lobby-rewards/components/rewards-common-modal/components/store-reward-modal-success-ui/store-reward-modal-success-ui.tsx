import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { Button, CustomImage } from '@components'
import { colors, Icon } from '@theme'
import { images } from '@utils'
import { config } from '@config'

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
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={closeModal}>
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
        </TouchableOpacity>
      </View>
      <View style={styles.SuccessImageContainer}>
        <CustomImage resizeMode={'contain'} source={images['image_success_reward']} style={styles.SuccessImage} />
      </View>
      <Text style={styles.SuccessText}>SUCCESS</Text>
      <Text style={styles.SuccessSubText}>{successMessage}</Text>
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

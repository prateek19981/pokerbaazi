import React, { FC, useRef, memo } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { colors } from '@theme'
import { translate } from '@translate'
import { CustomFastText, Icon } from '@components'
import { useNavigation } from '@react-navigation/core'

import { styles } from './network-error.styles'
import { NetworkErrorProps } from '../../poker-tv-shorts.props'

export const NetworkError: FC<NetworkErrorProps> = memo(() => {
  const navigation = useNavigation()

  const handleGoBack = useRef((): void => {
    navigation.goBack()
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.IconContainer}>
        <Icon name="table-disconnected-state" size={34} color={colors.palette.white} />
      </View>
      <CustomFastText style={styles.ConnectionTitle}>{translate('pokerTv.noInternetConnection')}</CustomFastText>
      <CustomFastText style={styles.ConnectionDescription}>{translate('pokerTv.noConnectionDescription')}</CustomFastText>
      <TouchableOpacity onPress={handleGoBack} style={styles.Button}>
        <CustomFastText style={styles.ButtonText}>Okay</CustomFastText>
      </TouchableOpacity>
    </View>
  )
})

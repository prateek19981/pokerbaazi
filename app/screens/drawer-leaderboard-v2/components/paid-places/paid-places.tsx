import React from 'react'
import { CustomFastText, Icon } from '@components'
import { translate } from '@translate'
import { View } from 'react-native'
import { styles } from './paid-places.styles'
import { PaidPlacesProps } from '../../types'

export const PaidPlaces: React.FC<PaidPlacesProps> = ({ paidPlaces, containerStyle }) => {
  return (
    <View style={[styles.PaidPlacesContainer, containerStyle]}>
      <View style={styles.RuppeeContainer}>
        <CustomFastText style={styles.Ruppee}>{translate('common.rupee')}</CustomFastText>
      </View>
      <View style={styles.PaidPlacesInnerContainer}>
        <Icon name={'player-icon'} style={styles.PaidPlacesIcon} />
        <CustomFastText style={styles.PaidPlaceText}>{paidPlaces}</CustomFastText>
      </View>
    </View>
  )
}

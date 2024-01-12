import React from 'react'
import { Icon } from '@components'
import { translate } from '@translate'
import { Text, View } from 'react-native'
import { styles } from './paid-places.styles'
import { PaidPlacesProps } from '../../types'

export const PaidPlaces: React.FC<PaidPlacesProps> = ({ paidPlaces, containerStyle }) => {
  return (
    <View style={[styles.PaidPlacesContainer, containerStyle]}>
      <View style={styles.RuppeeContainer}>
        <Text style={styles.Ruppee}>{translate('common.rupee')}</Text>
      </View>
      <View style={styles.PaidPlacesInnerContainer}>
        <Icon name={'player-icon'} style={styles.PaidPlacesIcon} />
        <Text style={styles.PaidPlaceText}>{paidPlaces}</Text>
      </View>
    </View>
  )
}

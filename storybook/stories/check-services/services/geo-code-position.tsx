import React from 'react'
import { Alert, Text, TouchableOpacity } from 'react-native'
import { AppGeoLocation } from '@utils'
import { Box } from '../components/box'
import { styles } from '../check-services.styles'
export interface GeoLocationProps {
}

export const GeoCodeService: React.FunctionComponent<GeoLocationProps> = () => {

  const geoCodePosition = async () => {
    Alert.alert('Check console for logs')
    AppGeoLocation.geoCodePosition(28.7041, 77.1025)
  }
  return (
    <Box
      title={'Geo Code'}
      headerRight={(
        <TouchableOpacity
          onPress={geoCodePosition}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={styles.ConvertText}>Convert</Text>
        </TouchableOpacity>
      )}
    />
  )
}

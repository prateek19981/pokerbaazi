import React from 'react'
import { Alert, Text, TouchableOpacity } from 'react-native'
import { AppGeoLocation } from '@utils'
import { Box } from '../components/box'

export interface GeoLocationProps {
}

export const GeoLocationService: React.FunctionComponent<GeoLocationProps> = () => {

  const fetchLocation = async () => {
    Alert.alert('Check console for logs')
    AppGeoLocation.getGeoCoordinates()
  }
  return (
    <Box
      title={'Geo Location'}
      headerRight={(
        <TouchableOpacity
          onPress={fetchLocation}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={{ textAlign: 'right' }}>Fetch Location</Text>
        </TouchableOpacity>
      )}
    />
  )
}

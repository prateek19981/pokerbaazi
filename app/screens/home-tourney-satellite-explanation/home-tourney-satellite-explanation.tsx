import React, { useRef } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomTouchableOpacity, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { FlatList, images } from '@utils'
import { translate } from '@translate'

import { makeStyles } from './home-tourney-satellite-explanation.styles'
import { config } from '@config'

const options = [
  {
    key: 'step-satellite-tourney',
    title: translate('satelliteExplanation.stepSatelliteTourney'),
    description: translate('satelliteExplanation.stepSatelliteTourneyDescription'),
    imageSource: images.image_satellite_step_satty,
  },
  {
    key: 'satellite-tourney',
    title: translate('satelliteExplanation.satelliteTourney'),
    description: translate('satelliteExplanation.satelliteTourneyDescription'),
    imageSource: images.image_satellite_tickets,
  },
  {
    key: 'multi-flight',
    title: translate('satelliteExplanation.multiFlightTourney'),
    description: translate('satelliteExplanation.multiFlightTourneyDescription'),
    imageSource: images.image_satellite_multi_flight,
  },
]

export const HomeTourneySatelliteExplanation = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const onPress = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: config.STATIC_SCREENS.SATELLITE_EXPLANATION,
      showHeader: false
    })
  }).current

  const renderItem = ({ item }) => {
    return (
      <View style={styles.ItemContainer}>
        <CustomImage style={styles.Image} source={item.imageSource} resizeMode={'contain'}/>
        <Text style={styles.Title}>{item.title}</Text>
        <Text style={styles.Description}>{item.description}</Text>
        <CustomTouchableOpacity style={styles.IconContainer} onPress={onPress}>
          <Icon name={'arrow-long-right'}/>
        </CustomTouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={translate('satelliteExplanation.whatIsSatellite')} />

      <FlatList
        data={options}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />

    </View>
  )
}

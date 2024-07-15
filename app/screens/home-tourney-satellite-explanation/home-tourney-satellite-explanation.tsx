import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon, ScreenHeader } from '@components'
import { useTheme } from '@theme'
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
      uri: config.SATELLITE_EXPLANATION,
      showHeader: false
    })
  }).current

  const renderItem = ({ item }) => {
    return (
      <View style={styles.ItemContainer}>
        <CustomImage style={styles.Image} source={item.imageSource} contentFit={'contain'}/>
        <CustomText style={styles.Title}>{item.title}</CustomText>
        <CustomText style={styles.Description}>{item.description}</CustomText>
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

import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { images } from '@utils'

import { CardView } from '../card-view'
import { CustomImage } from '../custom-image'
import { CustomImageBackground } from '../custom-image-background'
import { CustomLottieView } from '../custom-lottie-view'

import { styles } from './how-to-play-tile-view.styles'

export const HowToPlayTile = () => {
  const navigation = useNavigation()
  const onContainerPress = () => navigation.navigate('HowToPlayPokerModal', { source: 'HOME_TILE' })

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
      <View style={styles.ContentContainer}>
        <CustomImageBackground
          source={images['how_to_play_tile_background']}
          resizeMode={'cover'}
          style={styles.ContainerImage}
        >
          <CustomLottieView source={require('./assets/learn-and-earn.json')} style={styles.Magician} autoPlay loop />
        </CustomImageBackground>
        <View style={styles.Arrow}>
          <CustomImage source={images['how_to_play_tile_arrow']} height={48} width={48} />
        </View>
      </View>
    </CardView>
  )
}

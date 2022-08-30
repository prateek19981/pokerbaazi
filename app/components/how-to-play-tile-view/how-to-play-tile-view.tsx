import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { images } from '@utils'

import { CardView } from '../card-view'
import { CustomImage } from '../custom-image'
import { CustomImageBackground } from '../custom-image-background'
import { CustomLottieView } from '../custom-lottie-view'

import { styles } from './how-to-play-tile-view.styles'
import { Device } from '@baazi-games/rn-utils-device'

interface HowToPlayTileProps {
  containerStyle?: any
  width?: number
  source?: string
  lastButtonTitle?: string
}

export const HowToPlayTile: React.FunctionComponent<HowToPlayTileProps> = (props) => {
  const navigation = useNavigation()
  const {
    containerStyle,
    width = Device.screenWidth - 54,
    source = 'HOME_TILE',
    lastButtonTitle = 'HEAD OVER TO THE PRACTICE TABLES',
  } = props
  const height = width * (80 / 322)
  const onContainerPress = () => navigation.navigate('HowToPlayPokerModal', { source, lastButtonTitle })

  return (
    <CardView style={[styles.Container, containerStyle, { width, height }]} onPress={onContainerPress} isTouchable={true}>
      <View style={styles.ContentContainer}>
        <CustomImageBackground
          source={images['how_to_play_tile_background']}
          resizeMode={'contain'}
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

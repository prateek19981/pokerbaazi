import React from 'react'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { Device, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { CustomImage, CustomImageBackground } from '../custom-native-components'
import { CardView } from '../card-view'
import { CustomLottieView } from '../custom-lottie-view'

import { styles } from './how-to-play-tile-view.styles'
import { useStores } from '@models'
import { translate } from '@translate'

interface HowToPlayTileProps {
  containerStyle?: any
  width?: number
  source?: string
  lastButtonTitle?: string
  onPress?: FunctionType
}

export const HowToPlayTile: React.FunctionComponent<HowToPlayTileProps> = (props) => {
  const navigation = useNavigation()
  const {
    onPress,
    containerStyle,
    width = Device.screenWidth,
    source = 'HOME_TILE',
    lastButtonTitle = 'HEAD OVER TO THE PRACTICE TABLES',
  } = props
  const store = useStores()
  const height = width * (80 / 322)
  const onContainerPress = () => {
    trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_BANNER_CLICKED_IT, store.AuthStore, {
      banner_name: 'how to play'
    })
    if (onPress) {
      onPress()
    } else {
      if (store.PokerTables?.openTables?.length < 1) {
        store.AppStateStore.setStartTutorialVisible(true)
      } else {
        Alert.alert(
          translate(`tutorial.alreadyJoined`),
          translate(`tutorial.alreadyActiveTable`),
          [
            { text: translate(`commonMessages.continue`), onPress: () => { } }
          ]
        )
      }
    }
  }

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

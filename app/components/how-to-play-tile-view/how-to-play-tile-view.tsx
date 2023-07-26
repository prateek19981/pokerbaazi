import React from 'react'
import { Alert } from 'react-native'

import { Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'

import { CustomImage, CustomPressable } from '../custom-native-components'

import { styles } from './how-to-play-tile-view.styles'
import { useStores } from '@models'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/core'

interface HowToPlayTileProps {
  containerStyle?: any
  width?: number
  source?: string
  onPress?: FunctionType
}

export const HowToPlayTile: React.FunctionComponent<HowToPlayTileProps> = (props) => {
  const {
    onPress,
    containerStyle,
    width = Device.screenWidth - 32,
    source = 'UNKNOWN',
  } = props
  const store = useStores()
  const navigation = useNavigation()
  const height = width * (210 / 990)
  const onContainerPress = () => {
    if (onPress) {
      onPress()
    } else {

      // common banner clicked event
      trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
        banner_name: 'How to play tile',
        lobby_name: source,
        redirection: 'Interactive Tutorial Screen',
        banner_type: 'Interactive tutorial',
      })

      trackCustomEventFirebase(TRACK_EVENTS.INTERACTIVE_TUTORIAL_BANNER_CLICKED, store.AuthStore, { source })
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_BANNER_CLICKED, store.AuthStore, { source })
      if (store.PokerTables.openTables?.length < 1) {
        navigation.navigate('TutorialStartScreen')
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
    <CustomPressable testID='how-to-play-banner' onPress={onContainerPress} style={[styles.Container, containerStyle]}>
      <CustomImage
        source={images['how_to_play_tile_background']}
        resizeMode={'contain'}
        style={[styles.LearnImage, { width, height }]}
      />
    </CustomPressable>
  )
}

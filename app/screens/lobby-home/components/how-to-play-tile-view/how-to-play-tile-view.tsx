import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomImageBackground, LottieView } from '@components'

import { styles } from './how-to-play-tile-view.styles'
import { useStores } from '@models'
import { images } from '@utils'

export const HowToPlayTile = observer(() => {
  const store = useStores()

  const onContainerPress = () => store.AppStateStore.setHowToPlayVisible(true)

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
        <View style={styles.ContentContainer}>
          <CustomImageBackground
            source={images['how_to_play_tile_background']}
            resizeMode={'stretch'}
            style={styles.ContainerImage}
          >
            <LottieView source={require('./assets/learn-and-earn.json')}
              style={styles.Magician}
              autoPlay
              loop />
          </CustomImageBackground>
          <View style={styles.Arrow}>
            <CustomImage source={images['how_to_play_tile_arrow']} height={48} width={48} />
          </View>
        </View>
    </CardView>
  )
})

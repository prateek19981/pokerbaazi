import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './tiny-card.styles'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { deeplinkNavigate } from '@utils'
import { useStores } from '@models'

interface Props {
  preset: string
}

export const TinyCard: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const store = useStores()
    const navigation = useNavigation()

    const { preset } = props

    const tinyCarouselItems = store.AppConfigStore.tinyCarousel[preset]

    return (
      <View style={styles.Container}>
        {tinyCarouselItems.map((tinyCarouselItem, index) => {
          return (
            <TouchableOpacity style={styles.TinyCarouselItem} key={`lottie-${index}`} onPress={() => deeplinkNavigate(navigation, tinyCarouselItem, true)} activeOpacity={0.6}>
              <View key={index} style={styles.LottieView}>
                <CustomImage style={styles.TinyCarouselImage} source={{ uri: tinyCarouselItem.imageUri }} />
                <Text style={styles.LottieLabel}>{tinyCarouselItem.name}</Text>
              </View>
            </TouchableOpacity>
          )
        })}
      </View>
    )
  },
)

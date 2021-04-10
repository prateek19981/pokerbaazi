import React, { memo, useEffect, useRef } from 'react'
import { Text, View, TouchableOpacity, Linking } from 'react-native'
import { DrawerActions, TabActions, useIsFocused, useNavigation, useFocusEffect } from '@react-navigation/native'
import { LottieView } from '../../../../components'
import { styles } from './tiny-card.styles'
import presets from './tiny-card.presets'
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

import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomGradient, CustomTouchableOpacity } from '@components'
import { deeplinkNavigate, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './tiny-card.styles'

interface Props {
  preset: string
}

export const TinyCard: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const store = useStores()
    const navigation = useNavigation()
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const { preset } = props

    const tinyCarouselItems = store.AppConfigStore.tinyCarousel[preset]

    return (
      <View style={styles.Container}>
        {tinyCarouselItems.map((tinyCarouselItem, index) => {
          if (!tinyCarouselItem.imageUri && !tinyCarouselItem.name) {
            return (
              <View style={[styles.TinyCarouselItem, styles.LottieView]} key={`lottie-${index}`}>
                <CustomGradient colors={[colors.palette.greyBB, colors.palette.grey9E]} style={styles.TinyCarouselImagePlaceholder} />
              </View>
            )
          }
          return (
            <CustomTouchableOpacity
              style={styles.TinyCarouselItem}
              key={`lottie-${index}`}
              onPress={() => {
                deeplinkNavigate(navigation, tinyCarouselItem, store)
                trackCustomEventFirebase(TRACK_EVENTS.MARKETING_BANNER_CLICKED, store.AuthStore,
                  {
                    name: tinyCarouselItem.name || "",
                    buttonText: tinyCarouselItem.buttonText || "",
                    bannerType: 'tinyCarousal'
                  }
                )
              }}
            >
              <View key={index} style={styles.LottieView}>
                <CustomImage style={styles.TinyCarouselImage} source={{ uri: tinyCarouselItem.imageUri }} />
                <Text style={styles.LottieLabel}>{tinyCarouselItem.name}</Text>
              </View>
            </CustomTouchableOpacity>
          )
        })}
      </View>
    )
  },
)

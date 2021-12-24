import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomGradient } from '@components'
import { deeplinkNavigate, trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { config } from '@config'
import { useTheme } from '@theme'

import { makeStyles } from './tiny-card.styles'
import { translate } from '@translate'

interface Props {
  preset: string
}

export const TinyCard: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const store = useStores()
    const navigation = useNavigation()
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const authDetails = store.AuthStore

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
            <TouchableOpacity
              style={styles.TinyCarouselItem}
              key={`lottie-${index}`}
              onPress={() => {
                deeplinkNavigate(navigation, tinyCarouselItem, true)
                trackCustomEvent(
                  authDetails,
                  translate(`trackingEventNames.marketingBannerClicked`),
                  {
                    name: tinyCarouselItem.name || "",
                    buttonText: tinyCarouselItem.buttonText || "",
                    bannerType: translate(`trackingEventNames.tinyCarouselItemClicked`)
                  }
                )
              }}
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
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

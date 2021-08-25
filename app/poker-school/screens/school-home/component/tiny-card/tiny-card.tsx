import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './tiny-card.styles'
import { deeplinkNavigate } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { CustomImage, CustomGradient } from '@components'

interface Props {
  preset: string
}

export const TinyCard: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const store = useStores()
    const navigation = useNavigation()

    const { preset } = props

    const tinyCarouselItems = {
      'tinyCarousel1':
        [
          {
            name: 'Course',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/invite.png',
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'Referral'
            }
          },
          {
            name: 'Progress',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/how-to-play.png',
            redirectionType: 'WEBLINK',
            redirectionParams: {
              redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
              browserRedirection: 'internal'
            }
          },
          {
            name: 'Videos',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/apt.png',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'TOURNAMENT',
              subGameType: 'TAB3',
            }
          }
        ],
      'tinyCarousel2':
        [
          {
            name: 'Course',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/invite.png',
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'Referral'
            }
          },
          {
            name: 'Progress',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/how-to-play.png',
            redirectionType: 'WEBLINK',
            redirectionParams: {
              redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
              browserRedirection: 'internal'
            }
          },
          {
            name: 'Videos',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/apt.png',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'TOURNAMENT',
              subGameType: 'TAB3',
            }
          }
        ],
      'tinyCarousel3':
        [
          {
            name: 'Course',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/invite.png',
            redirectionType: 'SCREEN',
            redirectionParams: {
              redirectionUrl: 'Referral'
            }
          },
          {
            name: 'Progress',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/how-to-play.png',
            redirectionType: 'WEBLINK',
            redirectionParams: {
              redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
              browserRedirection: 'internal'
            }
          },
          {
            name: 'Videos',
            imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/apt.png',
            redirectionType: 'GAMELISTING',
            redirectionParams: {
              gameType: 'TOURNAMENT',
              subGameType: 'TAB3',
            }
          }
        ],
    }

    // const tinyCarouselItems = store.AppConfigStore.tinyCarousel[preset]

    return (
      <View style={styles.Container}>
        {DefaultTinyCarouselData.map((tinyCarouselItem, index) => {
          if (!tinyCarouselItem.imageUri && !tinyCarouselItem.name) {
            return (
              <View style={[styles.TinyCarouselItem, styles.LottieView]} key={`lottie-${index}`}>
                <CustomGradient colors={[colors.palette.greyBB, colors.palette.grey9E]} style={styles.TinyCarouselImagePlaceholder} />
              </View>
            )
          }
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

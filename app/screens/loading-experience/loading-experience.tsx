import { FunctionComponent, useCallback, useEffect } from 'react'
import { BackHandler, View } from 'react-native'
import { CustomFastImage, CustomImage, CustomImageBackground, CustomText } from '@components'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { translate } from '@translate'
import { images, AndroidUtils } from '@utils'
import React, { observer } from 'mobx-react-lite'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../poker-tables/poker-table-view-new/blocks'
import { styles } from './loading-experience.styles'

interface LoadingExperienceProps {
  route?: any
}

export const LoadingExperience: FunctionComponent<LoadingExperienceProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const { isProPlayer } = store.AppStateStore
  const progress = useSharedValue(0)
  const { achievementsConfig } = store.AppStaticConfigStore
  const listing = achievementsConfig.map(() => useSharedValue(0))
  const listingImage = achievementsConfig.map(() => useSharedValue(0))

  const progressStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: isProPlayer ? colors.palette.blue8FF : colors.palette.white357,
      width: `${interpolate(progress.value, [0, 1], [0, 100])}%`,
    }
  })

  const ContainerBackgroundStyle = (index) =>
    useAnimatedStyle(() => {
      return {
        opacity: listing[index].value,
        transform: [{ translateY: interpolate(listing[index].value, [0, 1], [20, 0]) }],
      }
    })

  const ListingItemImageStyle = (index) =>
    useAnimatedStyle(() => {
      return {
        opacity: listingImage[index].value,
        transform: [{ translateY: interpolate(listingImage[index].value, [0, 0.5, 0.7, 1], [-80, 20, -10, 0]) }],
      }
    })

  useEffect(() => {
    (async () => {
      if (!isProPlayer) {
        CustomFastImage.preload([images['image_background_tutorial_1'], images['image_desk_tutorial_1']])
      }
      animateTiming(progress, 1, { duration: 5000 }).then(() => {
        store.AuthStore.setTutorialShow(false)
        navigation.navigate('LobbyNavigator')
        if (!isProPlayer) {
          store.AppStateStore.setStartTutorialVisible(true)
        }
      })
      for (const listItem in achievementsConfig) {
        await new Promise((resolve) => {
          (async () => {
            animateTiming(listing[listItem], 1, { duration: 800 })
            await animateTiming(listingImage[listItem], 0.5, { duration: 800 })
            resolve('true')
            await animateTiming(listingImage[listItem], 1, { duration: 700 })
          })()
        })
      }
    })()
  }, [])

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true
      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
      }
    }, [])
  )

  return (
    <CustomImageBackground source={images[isProPlayer ? 'pro_user_bg' : 'beg_user_bg']} style={styles.Container}>
      <View style={styles.TextBackground}>
        <CustomText style={styles.LoadingExperienceText}>
          {translate(isProPlayer ? 'tutorial.loadingExperience' : 'tutorial.loadingTutorial')}
        </CustomText>
      </View>
      <Animated.View style={[styles.Progress, !AndroidUtils.isDeprecatedAndroid() && progressStyle]}></Animated.View>

      <View style={styles.ListContainer}>
        {achievementsConfig.map((item, index) => {
          return (
            <Animated.View key={index} style={ContainerBackgroundStyle(index)}>
              <CustomImageBackground source={images['achievements_badge_bg']} style={styles.AchievementBadgeBg} resizeMode={'contain'}>
                <Animated.View style={ListingItemImageStyle(index)}>
                  <CustomImage source={images[item.image_name]} style={styles.ListingImage} resizeMode={'contain'} />
                </Animated.View>
                <View>
                  <CustomText style={styles.ListingTitle}>{item.title}</CustomText>
                  <CustomText style={styles.ListingSubtitle}>{item.subtitle.toUpperCase()}</CustomText>
                </View>
              </CustomImageBackground>
            </Animated.View>
          )
        })}
      </View>
    </CustomImageBackground>
  )
})

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { images } from '@utils'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useEffect } from 'react'
import { View } from 'react-native'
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

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${interpolate(progress.value, [0, 1], [0, 100])}%`,
    }
  })

  useEffect(() => {
    (async () => {
      await animateTiming(progress, 1, { duration: 5000 })
      navigation.navigate('LobbyNavigator')
      if (!isProPlayer) {
        store.AppStateStore.setStartTutorialVisible(true)
      }
    })()
  }, [])

  return (
    <CustomImageBackground source={images[isProPlayer ? 'pro_user_bg' : 'beg_user_bg']} style={styles.Container}>
      <View style={styles.TextBackground}>
        <CustomText style={styles.LoadingExperienceText}>
          {translate(isProPlayer ? 'tutorial.loadingExperience' : 'tutorial.loadingTutorial')}
        </CustomText>
      </View>
      <Animated.View style={[styles.Progress, progressStyle]}></Animated.View>

      <View style={styles.ListContainer}>
        {achievementsConfig.map((item, index) => {
          return (
            <CustomImageBackground
              key={index}
              source={images['achievements_badge_bg']}
              style={styles.AchievementBadgeBg}
              resizeMode={'contain'}
            >
              <CustomImage source={images[item.image_name]} style={styles.ListingImage} resizeMode={'contain'} />
              <View>
                <CustomText style={styles.ListingTitle}>{item.title}</CustomText>
                <CustomText style={styles.ListingSubtitle}>{item.subtitle.toUpperCase()}</CustomText>
              </View>
            </CustomImageBackground>
          )
        })}
      </View>
    </CustomImageBackground>
  )
})

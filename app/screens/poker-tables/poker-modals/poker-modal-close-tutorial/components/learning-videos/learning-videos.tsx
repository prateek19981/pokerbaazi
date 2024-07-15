import React, { useRef, useState } from 'react'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomVideo } from '@components'
import { styles } from './learning-videos.styles'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { View } from 'react-native'
import { AppLanguage } from '../../../../../../models/app-state'

interface LearningVideosProps {
  videoRef: any
}

export const LearningVideos = observer((props: LearningVideosProps) => {
  const [showVideo, setShowVideo] = useState(false)
  const store = useStores()
  const { learnVideoConfig } = store.AppStaticConfigStore
  const { appLanguage } = store.AppStateStore

  const { videoRef } = props

  const uri = appLanguage === AppLanguage.HINDI ? learnVideoConfig?.videoUrlHi : learnVideoConfig?.videoUrlEn

  const onPress = useRef(() => {
    setShowVideo(!showVideo)
    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_VIDEO_VIEWED, store.AuthStore, {
      video_name: learnVideoConfig?.videoTitle,
      app_language: appLanguage,
      video_url: uri
    })
  }).current

  return (
    <View style={styles.Container}>
      {!showVideo || !uri ? (
        <CustomImageBackground
          style={styles.VideoImage}
          contentFit={'contain'}
          source={images[appLanguage === AppLanguage.HINDI ? 'image_learn_poker_hindi' : 'image_learn_poker_english']}
        >
          <CustomPressable style={styles.ButtonContainer} useRn={true} onPress={onPress}>
            <CustomImage style={styles.PlayButton} contentFit={'contain'} source={images['image_play_button']} />
          </CustomPressable>
          <View style={styles.Overlay}></View>
        </CustomImageBackground>
      ) : (
        <CustomVideo
          ref={videoRef}
          style={[styles.VideoImage, styles.Video]}
          source={{ uri }}
          isLooping={false}
          useNativeControls={true}
          shouldPlay={true}
          name={learnVideoConfig?.videoTitle}
        />
      )}
      <View>
        <CustomText style={styles.Title}>{learnVideoConfig?.videoTitle}</CustomText>
        <CustomText style={styles.Duration}>{learnVideoConfig?.videoDurationText}</CustomText>
      </View>
    </View>
  )
})

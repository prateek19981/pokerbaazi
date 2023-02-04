import React, { useRef, useState } from 'react'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomVideo } from '@components'
import { styles } from './learning-videos.styles'
import { images } from '@utils'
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

  const onPress = useRef(() => {
    setShowVideo(!showVideo)
  }).current

  const uri = appLanguage === AppLanguage.HINDI ? learnVideoConfig?.videoUrlHi : learnVideoConfig?.videoUrlEn

  return (
    <View style={styles.Container}>
      {!showVideo || !uri ? (
        <CustomImageBackground style={styles.VideoImage} resizeMode={'contain'} source={images['image_learn_video']}>
          <CustomPressable style={styles.ButtonContainer} useRn={true} onPress={onPress}>
            <CustomImage style={styles.PlayButton} resizeMode={'contain'} source={images['image_play_button']} />
          </CustomPressable>
          <View style={styles.overlay}></View>
        </CustomImageBackground>
      ) : (
        <CustomVideo
          ref={videoRef}
          style={[styles.VideoImage, styles.Video]}
          source={{ uri }}
          isLooping={false}
          useNativeControls={true}
          shouldPlay={true}
        />
      )}
      <View>
        <CustomText style={styles.Title}>{learnVideoConfig?.videoTitle}</CustomText>
        <CustomText style={styles.Duration}>{learnVideoConfig?.videoDurationText}</CustomText>
      </View>
    </View>
  )
})

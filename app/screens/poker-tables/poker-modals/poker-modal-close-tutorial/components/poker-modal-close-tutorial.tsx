import React from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomImageBackground } from '@components'

import { styles } from './poker-modal-close-tutorial.styles'
import { observer } from 'mobx-react-lite'
import { images } from '@utils'

interface LearningVideosProps {
  videos: any
}

export const LearningVideos = observer((props: LearningVideosProps, ref) => {
  return (
    <View style={styles.Container}>
      {props.videos.map((video) => {
        return (
          <View style={styles.VideoContainer} key={video.videoId}>
            <CustomImageBackground style={styles.VideoImage} resizeMode={'contain'} source={video.thumbnail}>
              <CustomImage style={styles.PlayButton} resizeMode={'contain'} source={images['image_play_button']} />
            </CustomImageBackground>
            <Text style={styles.Title}>{video.title}</Text>
            <Text style={styles.Duration}>{video.duration}</Text>
          </View>
        )
      })}
    </View>
  )
})

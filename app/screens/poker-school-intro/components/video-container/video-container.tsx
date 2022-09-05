import React from 'react'
import { View } from 'react-native'

import { CardView, CustomText, CustomYoutubeIframe } from '@components'

import { styles } from './video-container.styles'

type VideoContainerProps = {
    link: string
    title: string
    description: string
}

export const VideoContainer = (props: VideoContainerProps) => {
  const { link, title, description } = props
  const videoId = link.split('v=')[1] || ''

  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.VideoContainer}>
        <CustomYoutubeIframe videoId={videoId} />
      </View>
      <CustomText style={styles.Title}>{title}</CustomText>
      <CustomText style={styles.Description}>{description}</CustomText>
    </CardView>
  )
}

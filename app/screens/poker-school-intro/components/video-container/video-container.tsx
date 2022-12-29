import React from 'react'
import { View } from 'react-native'
import Video from 'react-native-video'

import { CustomText, CustomTouchableOpacity } from '@components'

import { styles } from './video-container.styles'
import { colors, Icon } from '@theme'

type VideoContainerProps = {
    link: string
    title: string
    description: string
    onPress?: () => void
}

export const VideoContainer = (props: VideoContainerProps) => {
  const { link, title, description, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        {/* <Video source={{ uri: link }}
       paused={true}
controls={false}
/> */}
        {/* <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'contain'}/> */}
        <Icon name='play' size={18} color={colors.palette.white} style={styles.PlayIcon} />
      </View>
      <View style={styles.DetailContainer}>
        <CustomText numberOfLines={2} style={styles.LessonTitle}>{title}</CustomText>
        <CustomText numberOfLines={2} style={styles.Description}>{description}</CustomText>
        <View style={styles.ArrowContainer}>
          <CustomText style={styles.LessonNumber}>Video</CustomText>
          <Icon name={'more-arrow'} size={12} color={colors.palette.black41} />
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}

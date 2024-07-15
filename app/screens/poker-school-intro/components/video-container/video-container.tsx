import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'

import { styles } from './video-container.styles'

type VideoContainerProps = {
    title: string
    description: string
    id: string
    onPress?: () => void
}

export const VideoContainer = (props: VideoContainerProps) => {
  const { title, description, id, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: `https://img.youtube.com/vi/${id}/default.jpg` }} style={styles.Thumbnail} contentFit={'contain'}/>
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

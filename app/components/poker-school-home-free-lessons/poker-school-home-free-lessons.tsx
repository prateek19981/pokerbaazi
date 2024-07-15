import React, { memo } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CustomTouchableOpacity, CustomImage, CustomText } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolHomeFreeLessonsProps } from './poker-school-home-free-lessons.props'
import { styles } from './poker-school-home-free-lessons.styles'

export const PokerSchoolHomeFreeLessons: React.FunctionComponent<PokerSchoolHomeFreeLessonsProps> = memo((props: PokerSchoolHomeFreeLessonsProps) => {
  const { thumbnailSource, lesson, gameType, audience, duration, title } = props

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={lesson}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} contentFit={'cover'} />
        <Icon name={'play'} size={18} color={colors.palette.white} style={styles.PlayIcon} />
      </View>
      <View style={styles.DetailContainer}>
        <View style={styles.TagContainer}>
          <CustomText style={styles.Tag}>{gameType}</CustomText>
          <CustomText style={styles.Tag}>{audience}</CustomText>
        </View>
        <CustomText style={styles.Duration}>{duration}</CustomText>
      </View>
      <CustomText numberOfLines={2} style={styles.Title}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
})

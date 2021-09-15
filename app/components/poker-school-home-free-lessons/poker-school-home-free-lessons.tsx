import React, { memo } from 'react'
import {
  Text, TouchableOpacity,
  View,
} from 'react-native'

import { PokerSchoolHomeFreeLessonsProps } from './poker-school-home-free-lessons.props'
import { styles } from './poker-school-home-free-lessons.styles'
import { CustomImage } from '../custom-image'
import { CustomImageBackground } from '../custom-image-background'
import { colors, Icon } from '@theme'

export const PokerSchoolHomeFreeLessons: React.FunctionComponent<PokerSchoolHomeFreeLessonsProps> = memo((props: PokerSchoolHomeFreeLessonsProps) => {
  const {
    thumbnailSource,
    lesson = () => null,
    gameType,
    audience,
    duration,
    title,
    style,
  } = props

  return (
    <View style={style}>
      <TouchableOpacity style={styles.MH} onPress={lesson} activeOpacity={0.6}>
        <View style={styles.ImageContainer}>
          <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} resizeMode={'cover'}/>
          <Icon name='play'
            size={18}
            color={colors.palette.white}
            style={styles.PlayIcon}
          />
        </View>
        <View style={styles.DetailContainer}>
          <View style={styles.TagContainer}>
            <Text style={styles.Tag}>{gameType}</Text>
            <Text style={styles.Tag}>{audience}</Text>
          </View>
          <Text style={styles.Duration}>{duration}</Text>
        </View>
        <Text numberOfLines={2}
          style={styles.Title}>{title}</Text>
      </TouchableOpacity>
    </View>
  )
})

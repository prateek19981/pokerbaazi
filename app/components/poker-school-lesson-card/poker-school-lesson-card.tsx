import React, { memo } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { PokerSchoolLessonCardProps } from './poker-school-lesson-card.props'
import { styles } from './poker-school-lesson-card.style'
import { CustomImage } from '../custom-image'
import { colors, Icon } from '@theme'

export const PokerSchoolLessonCard: React.FunctionComponent<PokerSchoolLessonCardProps> = memo((props: PokerSchoolLessonCardProps) => {
  const {
    onPress,
    source,
    lessonTitle,
    lessonNumber,
    duration,
    videoStatus,
    containerStyle
  } = props

  return (
    <TouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'cover'}/>
        <Icon name='play'
          size={18}
          color={colors.palette.white}
          style={styles.PlayIcon}
        />
      </View>
      <View style={styles.DetailContainer}>
        <Text numberOfLines={2} style={styles.LessonTitle}>{lessonTitle}</Text>
        <Text numberOfLines={1} style={styles.LessonNumber}>{lessonNumber}</Text>
        <View style={styles.Status}>
          <Text style={styles.Duration}>{duration}</Text>
          <View style={styles.BlankView}/>
          {videoStatus && <Icon name={'tick-icon'} size={12} color={colors.palette.green22}/>}
        </View>

      </View>

    </TouchableOpacity>
  )
})

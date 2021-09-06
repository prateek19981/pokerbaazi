import React, { memo } from 'react'
import {
  Text, TouchableOpacity,
  View,
} from 'react-native'

import { PokerSchoolHomeFreeLessonsProps } from './poker-school-home-free-lessons.props'
import { styles } from './poker-school-home-free-lessons.styles'
import { CustomImage } from '../custom-image'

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
        <CustomImage source={thumbnailSource}
          style={styles.Thumbnail} />
        <View style={styles.DetailContainer}>
          <View style={{ flexDirection: 'row' }}>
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

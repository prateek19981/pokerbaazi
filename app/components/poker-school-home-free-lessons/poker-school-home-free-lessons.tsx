import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { colors, Icon } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CustomImage } from '../custom-image'

import { PokerSchoolHomeFreeLessonsProps } from './poker-school-home-free-lessons.props'
import { styles } from './poker-school-home-free-lessons.styles'

export const PokerSchoolHomeFreeLessons: React.FunctionComponent<PokerSchoolHomeFreeLessonsProps> = memo((props: PokerSchoolHomeFreeLessonsProps) => {
  const { thumbnailSource, lesson, gameType, audience, duration, title } = props

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={lesson}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} resizeMode={'cover'} />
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
    </CustomTouchableOpacity>
  )
})

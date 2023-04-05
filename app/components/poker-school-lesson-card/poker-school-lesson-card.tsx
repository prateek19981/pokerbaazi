import React, { memo, useState } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolLessonCardProps } from './poker-school-lesson-card.props'
import { styles } from './poker-school-lesson-card.style'

export const PokerSchoolLessonCard: React.FunctionComponent<PokerSchoolLessonCardProps> = memo((props) => {
  const {
    onPress,
    source,
    lessonTitle,
    lessonNumber,
    duration,
    videoStatus,
    containerStyle,
  } = props

  const [showMoreButton, setShowMoreButton] = useState(false)
  const [numLines, setNumLines] = useState(undefined)
  const textShown = false

  const onTextLayout = (e) => {
    if (e.nativeEvent.lines.length > 2 && !textShown) {
      setNumLines(2)
      setShowMoreButton(true)
    }
  }

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.ImageContainer}>
          <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'contain'} />
          <Icon name='play' size={18} color={colors.palette.white} style={styles.PlayIcon} />
        </View>
        <View style={styles.DetailContainer}>
          <View style={styles.TitleContainer}>
            {videoStatus ? <Icon name={'tick-icon'} size={14} color={colors.palette.green22} style={styles.TickIcon}/> : null}
            <CustomText numberOfLines={1} style={styles.LessonTitle}>{lessonTitle}</CustomText>
          </View>
          <CustomText numberOfLines={numLines} style={styles.LessonNumber} onTextLayout={onTextLayout}>{lessonNumber}</CustomText>

          {showMoreButton ? <CustomText style={styles.ViewMore}>{textShown ? null : 'View More'}</CustomText> : null}

          <CustomText style={showMoreButton ? styles.Duration : styles.DurationWithoutViewMore}>{duration}</CustomText>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
})

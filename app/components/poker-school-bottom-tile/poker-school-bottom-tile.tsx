import React, { memo } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'
import { SchoolItemType } from '@constants'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolBottomTileProps } from './poker-school-bottom-tile.props'
import { styles } from './poker-school-bottom-tile.styles'

export const PokerSchoolBottomTile: React.FunctionComponent<PokerSchoolBottomTileProps> = memo(props => {

  const { onPress, item } = props

  return <CustomTouchableOpacity style={styles.Container} onPress={onPress}>
    <View style={[styles.ThumbnailContainer, item.type === SchoolItemType.QUIZ && styles.QuizThumbnailPL]}>
      {item.type === SchoolItemType.QUIZ ? <View style={styles.Thumbnail}>
        <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} resizeMode={'contain'} />
      </View> : <View style={[styles.Thumbnail, styles.VideoThumbnail]}>
        <CustomImage source={{ uri: item.thumbnail }} style={styles.Image} resizeMode={'contain'}/>
      </View>}
    </View>
    <View style={styles.LabelsContainer}>
      <View style={styles.UpcomingContainer}><CustomText style={styles.UpcomingLabel}>{translate(`pokerSchoolStatic.upcoming`)}</CustomText></View>
      <View style={styles.CenterContentContainer}>
        <CustomText style={styles.ItemTitle} numberOfLines={1} ellipsizeMode={'tail'}>{item.quizTitle || item.title}</CustomText>
        <View style={styles.ItemTypeArrowContainer}>
          <View style={styles.ItemTypeContainer}>
          <CustomText style={styles.ItemTypeLabel}>{item.type}</CustomText>
        </View>
        <Icon name={'table-arrow-down'} style={styles.ArrowIcon} color={colors.palette.grey41} size={12}/></View>
      </View>
      {item.chapterTitle ? <CustomText style={styles.ChapterTitle}>{item.chapterTitle}</CustomText> : null}
    </View>
  </CustomTouchableOpacity>
})

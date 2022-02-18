import React, { memo } from 'react'
import { View, Text } from 'react-native'
import { colors, Icon } from '@theme'
import { images } from '@utils'
import { CustomImage } from '../custom-image'

import { styles } from './poker-school-bottom-tile.styles'
import { PokerSchoolBottomTileProps } from './poker-school-bottom-tile.props'
import { translate } from '@translate'
import { SchoolItemType } from '@constants'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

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
      <View style={styles.UpcomingContainer}><Text style={styles.UpcomingLabel}>{translate(`pokerSchoolStatic.upcoming`)}</Text></View>
      <View style={styles.CenterContentContainer}>
        <Text style={styles.ItemTitle} numberOfLines={1} ellipsizeMode={'tail'}>{item.quizTitle || item.title}</Text>
        <View style={styles.ItemTypeArrowContainer}>
          <View style={styles.ItemTypeContainer}>
          <Text style={styles.ItemTypeLabel}>{item.type}</Text>
        </View>
        <Icon name={'table-arrow-down'} style={styles.ArrowIcon} color={colors.palette.grey41} size={12}/></View>
      </View>
      {item.chapterTitle ? <Text style={styles.ChapterTitle}>{item.chapterTitle}</Text> : null}
    </View>
  </CustomTouchableOpacity>
})

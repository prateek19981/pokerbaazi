import React, { memo, } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolHomeCourseCardProps } from './poker-school-home-course-card.props'
import { styles } from './poker-school-home-course-card.style'
import { CustomImage, } from '../custom-image'
import { CustomImageBackground } from '../custom-image-background'

export const PokerSchoolHomeCourseCard: React.FunctionComponent<PokerSchoolHomeCourseCardProps> = memo((props: PokerSchoolHomeCourseCardProps) => {
  const {
    title,
    proficiency,
    videoCount,
    quizCount,
    language,
    onPress,
    thumbnailSource
  } = props

  return (
    <TouchableOpacity style={styles.MH} onPress={onPress} activeOpacity={0.6}>
      <View style={styles.Container}>
        <View style={styles.FD}>
          <Text style={styles.ProficiencyTag}>{proficiency}</Text>
          <View style={styles.FX}/>
        </View>
        <Text numberOfLines={2} style={styles.Title}>{title}</Text>
        <View style={styles.QuizCountContainer}>
          <Icon name='contents'
            size={12}
            color={colors.palette.grey41}
          />
          <Text style={styles.QuizCount}>{videoCount} Videos | {quizCount} Quiz's</Text>
        </View>
        <View style={styles.LanguageContainer}>
          <Icon name='languages'
            size={12}
            color={colors.palette.grey41}
          />
          <Text style={styles.QuizCount}>{language}</Text>
        </View>
        <CustomImageBackground source={{ uri: thumbnailSource }}
          style={styles.Thumbnail} imageStyle={styles.BackGroundImage} ><Icon name='play'
            size={18}
            color= {colors.palette.white}
          /></CustomImageBackground>
      </View>
      <View style={styles.BottomLineOne}/>
      <View style={styles.BottomLineTwo}/>
    </TouchableOpacity>
  )
})

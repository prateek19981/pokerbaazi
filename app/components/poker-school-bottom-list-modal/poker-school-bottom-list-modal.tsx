import React, { memo } from 'react'
import { View } from 'react-native'

import { Device, FlatList } from '@utils'
import { colors } from '@theme'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { useStores } from '@models'
import { SchoolItemType } from '@constants'

import { CustomText } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolQuizCard } from '../poker-school-quiz-card/poker-school-quiz-card'
import { PokerSchoolLessonCard } from '../poker-school-lesson-card'
import { PokerSchoolCourseQuizCard } from '../poker-school-course-quiz-card'
import { PokerSchoolCourseVideoCard } from '../poker-school-course-video-card'

import { PokerSchoolBottomListProps } from './poker-school-bottom-list-modal.props'
import { styles } from './poker-school-bottom-list-modal.styles'

export const PokerSchoolBottomListModal: React.FunctionComponent<PokerSchoolBottomListProps> = memo((props) => {

  const rootStore = useStores()
  const { list, visible, onHideModal, nextScreen, style, courseName, currentSelectedCard } = props

  const onModalHide = () => {
    onHideModal()
  }

  const navigationHandler = (nextItemId, nextItemType) => {
    nextScreen(nextItemId, nextItemType)
    onModalHide()
  }

  const renderItem = ({ item }) => {
    if (item.courseContentType === 'courseQuiz') {
      return <PokerSchoolCourseQuizCard
        containerStyle={item.id === currentSelectedCard && styles.CourseQuizTile}
        title={item.quizTitle}
        question={item.questionCount}
        key={item.id}
        onPress={() => navigationHandler(item.id, item.type)}
        quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(item.id)}
        quizProgress={rootStore.PokerSchoolStore.Quiz.getQuizProgress(item.id)}
      />
    } else if (item.courseContentType === 'courseVideo') {
      return <PokerSchoolCourseVideoCard
        containerStyle={item.id === currentSelectedCard && styles.CourseLessonCard}
        lessonTitle={item.title}
        lessonNumber={item.lessonNumber}
        duration={item.duration}
        key={item.id}
        onPress={() => navigationHandler(item.id, item.type)}
        videoStatus={rootStore.PokerSchoolStore.Courses.getVideoStatus(item.id)}
        videoProgress={rootStore.PokerSchoolStore.Courses.getVideoProgress(item.id)}
      />
    } else if (item.type === SchoolItemType.QUIZ) {
      return (
        <PokerSchoolQuizCard
          containerStyle={[styles.QuizTile, item.id === currentSelectedCard && styles.CourseQuizTile]}
          title={item.quizTitle}
          question={item.questionCount}
          quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(item.id)}
          key={item.id}
          onPress={() => navigationHandler(item.id, item.type)}
        />
      )
    } else if (item.type === SchoolItemType.VIDEO) {
      return <PokerSchoolLessonCard
        containerStyle={[styles.LessonCard, item.id === currentSelectedCard && styles.CourseLessonCard]}
        source={item.thumbnail}
        lessonTitle={item.title}
        lessonNumber={item.audience}
        duration={item.duration}
        key={item.id}
        onPress={() => navigationHandler(item.id, item.type)}
      />
    } else {
      return <View style={styles.ChapterHeader}>
        <CustomText style={styles.HeaderText}>{item.title} {item.chapterNumber}</CustomText>
      </View>
    }
  }

  const listItemSeparator = () => {
    return <View style={styles.ListItemSeparator}/>
  }

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      tag={'PokerSchoolBottomListModal'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      modalStyle={styles.ModalStyle}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.Container}
      contentContainerStyle={{ height: Device.screenHeight - (Device.horizontalScale(211) + style.height), ...styles.PlaylistModal }}
    >
      <View style={styles.ModalContentsContainer}>
        <View style={styles.CloseButtonContainer} />
        {courseName && <View style={styles.CourseHeader}>
          <CustomText style={styles.CourseHeaderText}>{courseName}</CustomText>
          <Icon name={'header-cross'} size={20} color={colors.palette.grey65} onPress={onModalHide} />
        </View>}
        <FlatList
          keyExtractor={item => item.id}
          data={list}
          renderItem={renderItem}
          contentContainerStyle={styles.ContentContainer}
          ItemSeparatorComponent={listItemSeparator}
          ListHeaderComponent={listItemSeparator}
          ListFooterComponent={listItemSeparator}
        />
      </View>
    </SwipeModal>
  )
})

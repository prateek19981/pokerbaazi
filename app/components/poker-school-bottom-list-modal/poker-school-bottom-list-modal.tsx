import React, { memo } from 'react'
import { FlatList } from 'react-native'

import { colors } from '@theme'
import { SwipeModal } from '../swipe-modal'
import { useStores } from '@models'

import { styles } from './poker-school-bottom-list-modal.styles'
import { PokerSchoolQuizCard } from '../poker-school-quiz-card/poker-school-quiz-card'
import { PokerSchoolBottomListProps } from './poker-school-bottom-list-modal.props'
import { PokerSchoolLessonCard } from '../poker-school-lesson-card'

export const PokerSchoolBottomListModal: React.FunctionComponent<PokerSchoolBottomListProps> = memo((props) => {

  const rootStore = useStores()
  const { list, visible, onHideModal, nextScreen } = props

  const onModalHide = () => {
    onHideModal()
  }

  const navigationHandler = (nextItemId, nextItemType, quizType) => {
    nextScreen(nextItemId, nextItemType, quizType)
    onModalHide()
  }

  const renderItem = ({ item }) => {
    if (item.type === 'quiz') {
      return (
        <PokerSchoolQuizCard
          title={item.quizTitle}
          question={item.questionCount}
          quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(item.id)}
          key={item.id}
          onPress = { () => navigationHandler(item.id, item.type, 'chapter') }
        />
      )
    } else {
      return <PokerSchoolLessonCard source={{ uri: item.thumbnail }}
        lessonTitle={item.title}
        lessonNumber={item.audience}
        duration={item.duration}
        key={item.id}
        onPress={() => navigationHandler(item.id, item.type, 'none')}
      />
    }
  }

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={true}
      modalStyle={styles.ModalStyle}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.Container}
      contentContainerStyle={styles.PlaylistModal}
    >
      <FlatList
        keyExtractor={item => item.id}
        data={list}
        renderItem={renderItem}
      />
    </SwipeModal>
  )
})

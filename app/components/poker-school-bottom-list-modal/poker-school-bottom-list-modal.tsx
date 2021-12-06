import React, { memo } from 'react'
import { View } from 'react-native'

import { Device, FlatList } from '@utils'
import { colors } from '@theme'
import { SwipeModal } from '../swipe-modal'
import { useStores } from '@models'

import { styles } from './poker-school-bottom-list-modal.styles'
import { PokerSchoolQuizCard } from '../poker-school-quiz-card/poker-school-quiz-card'
import { PokerSchoolBottomListProps } from './poker-school-bottom-list-modal.props'
import { PokerSchoolLessonCard } from '../poker-school-lesson-card'

export const PokerSchoolBottomListModal: React.FunctionComponent<PokerSchoolBottomListProps> = memo((props) => {

  const rootStore = useStores()
  const { list, visible, onHideModal, nextScreen, style } = props

  const onModalHide = () => {
    onHideModal()
  }

  const navigationHandler = (nextItemId, nextItemType) => {
    nextScreen(nextItemId, nextItemType)
    onModalHide()
  }

  const renderItem = ({ item }) => {
    if (item.type === 'quiz') {
      return (
        <PokerSchoolQuizCard
          title={item.quizTitle}
          question={item.questionCount}
          containerStyle={styles.QuizTile}
          quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(item.id)}
          key={item.id}
          onPress = {() => navigationHandler(item.id, item.type)}
        />
      )
    } else {
      return <PokerSchoolLessonCard
        containerStyle={styles.LessonCard}
        source={item.thumbnail}
        lessonTitle={item.title}
        lessonNumber={item.audience}
        duration={item.duration}
        key={item.id}
        onPress={() => navigationHandler(item.id, item.type)}
      />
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
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={true}
      modalStyle={styles.ModalStyle}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.Container}
      contentContainerStyle={{ height: Device.screenHeight - (Device.horizontalScale(211) + style.height + 10), ...styles.PlaylistModal }}
    >
      <FlatList
        keyExtractor={item => item.id}
        data={list}
        renderItem={renderItem}
        contentContainerStyle={styles.ContentContainer}
        ItemSeparatorComponent={listItemSeparator}
        ListHeaderComponent={listItemSeparator}
        ListFooterComponent={listItemSeparator}
      />
    </SwipeModal>
  )
})

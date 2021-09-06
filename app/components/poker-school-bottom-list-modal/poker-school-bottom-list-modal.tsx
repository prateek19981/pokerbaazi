import React, { memo } from 'react'
import { FlatList } from 'react-native'

import { colors } from '@theme'
import { SwipeModal } from '../swipe-modal'
import { useStores } from '@models'

import { styles } from './poker-school-bottom-list-modal.styles'
import { PokerSchoolQuizCard } from '../poker-school-quiz-card/poker-school-quiz-card'
import { PokerSchoolBottomListProps } from './poker-school-bottom-list-modal.props'

export const PokerSchoolBottomListModal: React.FunctionComponent<PokerSchoolBottomListProps> = memo((props) => {

  const rootStore = useStores()
  const { getQuizStatus } = rootStore.PokerSchoolStore.Quiz
  const { list, visible, onHideModal, nextScreen } = props

  const onModalHide = () => {
    onHideModal()
  }

  const navigationHandler = (quizId) => {
    nextScreen(quizId)
    onModalHide()
  }

  const renderItem = ({ item }) => {
    return (
      <PokerSchoolQuizCard
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress = {() => navigationHandler(item.quizId)}
      />
    )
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
        keyExtractor={item => item.quizId}
        data={list}
        renderItem={renderItem}
      />
    </SwipeModal>
  )
})

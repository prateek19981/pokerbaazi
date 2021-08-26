import React, { useState } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { styles } from './bottom-list-modal.styles'
import { CustomImage, SwipeModal } from '@components'
import { Quiz } from '../quiz/quiz'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

interface BottomListProps {
  list: any
  visible: boolean
  toggleModal: () => void
}

export const BottomListModal: React.FunctionComponent<BottomListProps> = props => {

  const rootStore = useStores()
  const { getQuizStatus, userResponses } = rootStore.SchoolRootStore.SchoolQuizStore
  const { list, visible, toggleModal } = props

  const navigation = useNavigation()

  const onModalHide = () => {
    toggleModal()
  }

  const quizNavigationHandler = (quizId) => {
    // toggleModal()
    if (userResponses[quizId]?.status === 'completed') {
      navigation.navigate('Score', { goBackRoute: 'SchoolHome', quizId })
    } else {
      navigation.navigate('Questionnaire', { goBackRoute: 'Score', quizId })
    }
    console.log("Running.....", visible)
  }

  const renderItem = ({ item }) => {
    return (
      <Quiz
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress = {() => quizNavigationHandler(item.quizId)}
      />
      // <TouchableOpacity style={styles.StickyBottom} activeOpacity={0.6} onPress={() => null}>
      //   <CustomImage source={{ uri: item.imgSrc }} style={styles.Image} />
      //   <View style={styles.TextContainer}>
      //     <Text style={styles.Title} ellipsizeMode={'tail'}>{item.title}</Text>
      //     <Text style={styles.SubTitle}>{item.subTitle}</Text>
      //   </View>
      //   <Icon name={'table-arrow-down'} style={styles.ArrowIcon} />
      // </TouchableOpacity>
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
      modalStyle={{ bottom: 0 }}
      backdropColor={colors.palette.transparent}
      containerStyle={{ justifyContent: 'flex-end', bottom: 0 }}
      contentContainerStyle={styles.PlaylistModal}
    >
      <FlatList
        keyExtractor={item => item.quizId}
        data={list}
        renderItem={renderItem}
      />
    </SwipeModal>
  )
}

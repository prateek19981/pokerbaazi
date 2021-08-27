import React, { memo } from 'react'
import { FlatList } from 'react-native'
import { colors } from '@theme'
import { styles } from './bottom-list-modal.styles'
import { SwipeModal } from '@components'
import { Quiz } from '../quiz/quiz'
import { useStores } from '@models'

interface BottomListProps {
  list: any
  visible: boolean
  onHideModal: () => void
  nextScreen: (val) => void
}

export const BottomListModal: React.FunctionComponent<BottomListProps> = memo((props) => {

  const rootStore = useStores()
  const { getQuizStatus } = rootStore.SchoolRootStore.SchoolQuizStore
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
      <Quiz
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress = {() => navigationHandler(item.quizId)}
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

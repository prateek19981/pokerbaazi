import React from 'react'
import { SwipeModal, CustomView, Divider, CustomPressable, CustomText, CustomFlatList, ModalAnimation } from '@components'
import { styles } from './poker-tv-category-modal.styles'
import { translate } from '@translate'

type CategoryItem = {
    sectionId: number;
    subSeriesId: number;
    title: string;
    description: string;
}

interface PokerTvCategoryModalProps {
  isVisible: boolean
  closeModal: FunctionType
  categoryData: Array<CategoryItem>
  onItemPress: (item: CategoryItem) => void

}

export const PokerTvCategoryModal = (props: PokerTvCategoryModalProps) => {
  const { isVisible, closeModal, categoryData, onItemPress } = props
  const keyExtractor = (_: any, index: number) => `poker-tv-category-item-${index}`

  const renderItem = ({ item }) => {
    return (
      <CustomPressable onPress={() => onItemPress(item)} style={styles.CategoryButton}>
        <CustomText style={styles.Title}>{ item?.title }</CustomText>
      </CustomPressable>
    )
  }

  return (
    <SwipeModal
      tag={'PokerTvCategoryBottomSheet'}
      enableSwipe={false}
      showHeader={false}
      isVisible={isVisible}
      inOutAnimation={ModalAnimation.SLIDE}
      slideDirection={'bottom'}
      containerStyle={styles.Container}
      animationOffset={-350}
      animationDuration={500}
      onBackdropPress={closeModal}
    >
    <CustomView style={styles.ModalContainer}>
      <CustomView style={styles.ModalHeader}>
        <Divider style={styles.Notch} />
        <CustomText style={styles.Heading}>{translate(`pokerTv.selectSection`)}</CustomText>
      </CustomView>
      <CustomView style={styles.ScrollContainer}>
        <CustomFlatList
          data={categoryData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
        />
      </CustomView>
    </CustomView>
    </SwipeModal>
  )
}

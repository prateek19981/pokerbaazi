import { CustomFastText,  CustomText,  CustomTouchableOpacity, CustomView, Icon } from '@components'
import React, { FC, JSX, useRef, useState } from 'react'
import { styles } from './horizontal-pagination.styles.ts'
import { colors } from '@theme'
import { FlatList } from 'react-native'
import { Device } from '@utils'

const ITEM_WIDTH = 32

interface HorizontalPaginationProps {
  totalItems?: number | undefined
  currentBatch?: number | undefined
  onSendOffset: (index: number) => void
  currentIndex: number
  setCurrentIndex: (prevIndex: number) => void | number
}

const HorizontalPagination: FC<HorizontalPaginationProps> = ({ totalItems, currentBatch, onSendOffset, currentIndex, setCurrentIndex }) => {
  const paginationLength = Math.ceil((totalItems ?? 0) / (currentBatch ?? 1))
  const paginationArray = Array.from({ length: paginationLength }, (_, i) => i + 1)

  const listRef = useRef<FlatList>(null)

  const next = (): void => {
    setCurrentIndex((prevIndex) => prevIndex + 1)
    onSendOffset(currentIndex + 1)
  }

  const prev = (): void => {
    setCurrentIndex((prevIndex) => prevIndex - 1 )
    onSendOffset(currentIndex - 1)
  }
  const goToIndex = (index: number): void => {
    setCurrentIndex(index)
    const scrollIndex: number = index - 1
    const centerOffset = scrollIndex * ITEM_WIDTH - Device.screenWidth / 4 + ITEM_WIDTH / 2

    listRef.current?.scrollToOffset({
      offset: Math.max(0, centerOffset),
      animated: true
    })
    onSendOffset(index)
  }

  const renderPaginationBlock = ({ item }: { item: number }): JSX.Element => {
    const isSelected = currentIndex === item
    return (
      <CustomTouchableOpacity style = {[styles.ActionButton, styles.PaginationBlock,  isSelected ? styles.SelectedButton : {}]} onPress={() => goToIndex(item)}>
        <CustomText style = {[styles.PaginationNumber, isSelected ? styles.SelectedNumber : {}]}>{item}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  const renderSeperator = (): JSX.Element => (
    <CustomView  style = {styles.Seperator}/>
  )
  return (
    <CustomView style = {styles.Container}>
      <CustomTouchableOpacity style = {[styles.ActionButton, styles.RotateIcon, currentIndex === 1 ? styles.DisabledActionButton : {}]} onPress={prev}>
        <Icon name ="table-arrow-up" size={12} color={colors.palette.grayBE}  />
      </CustomTouchableOpacity>
      <CustomView style = {styles.PaginationContainer}>
        <FlatList
          data = {paginationArray}
          ref= {listRef}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderPaginationBlock}
          style ={styles.PaginationBlock}
          horizontal
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={renderSeperator}
          getItemLayout={(data, index) => ({
            length: ITEM_WIDTH,
            offset: ITEM_WIDTH * index,
            index
          })}
        />
      </CustomView>
      <CustomTouchableOpacity style = {[styles.ActionButton, styles.RotateIcon, currentIndex === paginationLength ? styles.DisabledActionButton : {}]} onPress ={next}>
        <Icon name ="table-arrow-down" size={12} color={colors.palette.grayBE} />
      </CustomTouchableOpacity>
    </CustomView>
  )
}

export default HorizontalPagination

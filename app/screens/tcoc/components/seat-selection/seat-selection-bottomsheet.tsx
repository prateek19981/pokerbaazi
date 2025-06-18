import React, { FC, useEffect, useState } from 'react'
import {  CustomImage, CustomPressable, CustomText, CustomView } from '@components'
import { styles } from './seat-selection-bottomsheet-styles'
import { TabItem, TabProps } from './seat-selection'
import { Dimensions, Image } from 'react-native'

interface SeatSelectionBottomSheetProps {
  selectedTab: string
  onPressTab: (item: TabItem) => void
  list: TabItem[]
  hideModal: () => void
}

const Tab: FC<TabProps> = ({ item, onPress, isSelected = false }) => (
  <CustomPressable
    onPress={() => onPress(item)}
    style={[styles.TabCont, isSelected && styles.TabContSelected]}
  >
    <CustomText style={[styles.TabText, isSelected && styles.TabTextSelected]}>
      {item.bsTabText}
    </CustomText>
  </CustomPressable>
)

const DEVICE_WIDTH = Dimensions.get('window').width
const HORIZONTAL_PADDING = 32

const SeatSelectionBottomSheet: FC<SeatSelectionBottomSheetProps> = ({ selectedTab, list, onPressTab, hideModal }) => {

  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  const currentImage = list.filter((item) => item.tabId === selectedTab)?.[0].bsBannerLink

  useEffect(() => {
    Image.getSize(
      currentImage,
      (w, h) => setSize({ width: w, height: h }),
      err => console.warn('Failed to get image size', err)
    )
  }, [currentImage, selectedTab])

  if (size == null){
    return null
  }

  const renderWidth = DEVICE_WIDTH - HORIZONTAL_PADDING
  const renderHeight = (size.height / size.width) * renderWidth

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.HeadingContainer}>
        <CustomText style={styles.TopHeading}>Qualification Criteria</CustomText>
      </CustomView>
      <CustomView style={styles.TabsContainer}>
        {list.map(item => (
          <Tab
            key={item.tabId}
            item={item}
            onPress={onPressTab}
            isSelected={item.tabId === selectedTab}
          />
        ))}
      </CustomView>
      <CustomView style={styles.BannerContainer}>
        <CustomImage key={`${selectedTab}`} source={{ uri: currentImage }} style={[styles.BannerImage, { height: renderHeight }]} resizeMode='contain'/>
      </CustomView>
    </CustomView>
  )
}

export default SeatSelectionBottomSheet

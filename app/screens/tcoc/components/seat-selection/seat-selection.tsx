import React, { FC, useEffect, useState } from 'react'
import { CustomImage, CustomImageBackground, CustomImagePreload, CustomPressable, CustomText, CustomView, Icon, SwipeModal } from '@components'
import { styles } from './seat-selection.styles'
import SeatSelectionBottomSheet from './seat-selection-bottomsheet'
import { Portal } from '@gorhom/portal'
import { getImage } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export interface TabItem {
  tabId: string
  tabText: string
  bannerLink: string
  bsTabText: string
  bsBannerLink: string
}

export interface TabProps {
  item: TabItem
  onPress: (item: TabItem) => void
  isSelected?: boolean
}
interface SeatSelectionProps {
  list: TabItem[]
}

const Tab: FC<TabProps> = ({ item, onPress, isSelected = false }) => (
  <CustomPressable
    onPress={() => onPress(item)}
    style={[styles.TabCont, isSelected && styles.TabContSelected]}
  >
    <Icon name='tcoc-seat' size={24} style={[styles.SeatIcon, isSelected && styles.SeatIconSelected]}/>
    <CustomText style={[styles.TabText, isSelected && styles.TabTextSelected]}>
      {item.tabText}
    </CustomText>
  </CustomPressable>
)

const SeatSelection: FC<SeatSelectionProps> = ({ list }) => {

  const [selectedTab, setSelectedTab] = useState(list[0].tabId)
  const [isVisible, setIsVisible] = useState(false)

  const currentImage = list.filter((item) => item.tabId === selectedTab)?.[0].bannerLink

  const store = useStores()

  const hideModal = (): void => {
    setIsVisible(false)
  }

  const onPressTab = (item: TabItem): void => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_SEAT_TABS_CLICKED, store?.AuthStore, {
      tabId_clicked: item.tabId,
      tabtext_clicked: item.tabText,
      banner_link: item.bannerLink
    })

    setSelectedTab(item.tabId)
  }

  const onClickViewAll = (): void => {
    setIsVisible(true)
  }

  useEffect(() => {
    const imagesToPreload = list.flatMap(({ bannerLink, bsBannerLink }) => [
      bannerLink,
      bsBannerLink
    ])
    CustomImagePreload(imagesToPreload)
  }, [])

  return (
    <>
      <CustomImageBackground
        style={styles.Container}
        source={getImage('image_tcoc_opencircuit')}
        resizeMode="contain"
      >
        <CustomView style={styles.SeatSelectionContainer}>
          <CustomImage
            key={`$${selectedTab}`}
            resizeMode="cover"
            style={styles.SeatBannerImage}
            source={{ uri: currentImage }}
          />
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
        </CustomView>

        <CustomText onPress={onClickViewAll} style={styles.ViewAll}>
          How to Qualify?
        </CustomText>
      </CustomImageBackground>
      <Portal>
        <SwipeModal
          enableSwipe={true}
          onBackdropPress={hideModal}
          onModalHide={hideModal}
          isVisible={isVisible}
          showHeader={false}
          containerStyle={styles.BottomSheetCont}
          animationOffset={-350}
        >
          <SeatSelectionBottomSheet
            selectedTab={selectedTab}
            onPressTab={onPressTab}
            list={list}
            hideModal={hideModal}
          />

        </SwipeModal>
      </Portal>

    </>
  )
}

export default SeatSelection

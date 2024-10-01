import React, { useRef, useState, JSX } from 'react'
import { View } from 'react-native'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomFastText, CustomLottieView, CustomTouchable, ReanimatedCarousel, ReanimatedCarouselRef } from '@components'
import { Device, PanGestureHandlerProps } from '@utils'

import { styles, TAB_BAR_HEIGHT, TAB_BAR_MARGIN } from './home-screen-tab-view.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Lotties } from '@assets'

interface HomeTabViewProps {
  data: {
    sectionHeight: number
    items: object[]
  }
  renderItem: FunctionType
}

const panGestureHandlerProps = { activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] } as PanGestureHandlerProps
const tabBarWidth = Device.screenWidth - TAB_BAR_MARGIN * 2
const PAGE_WIDTH = Device.screenWidth

const TabNewTag = observer(() => {
  const store = useStores()
  if (!store.AppStateStore.homeScreenFocused) {
    return null
  }
  return <CustomLottieView source={Lotties.NewTag} style={styles.NewTagLottie} autoPlay={true} loop={true} speed={0.8} />
})

const TabTitle = ({ focused, item }): JSX.Element => <CustomFastText style={focused ? styles.SelectedText : styles.NotSelectedText}>{item.mainTitle}</CustomFastText>

const HomeTabScreen = ({ data, height, renderItem }): JSX.Element => (
  <View style={[styles.TabScreenContainer, { height, width: Device.screenWidth }, data.screenStyle]}>
    {data?.items?.map?.((item: DeeplinkNavigationDataType) => renderItem?.(item, data))}
  </View>
)

const CustomHomeTabView = ({ height, tabsData, renderScreen }): JSX.Element => {
  const progressValue = useSharedValue<number>(0, true)
  const carouselRef = useRef<ReanimatedCarouselRef>(null)
  const [selectedTabIndex, setSelectedTabIndex] = useState(0)

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(progressValue.value, [0, tabsData.length], [TAB_BAR_MARGIN, Device.screenWidth - TAB_BAR_MARGIN]) }
    ]
  }))

  const onTabPress = useRef((index: number) => {
    carouselRef.current?.scrollTo({ index, animated: true, onFinished: () => setSelectedTabIndex(index) })
  }).current

  const onProgressChange = useRef((_: number, absoluteProgress: number) => {
    progressValue.value = absoluteProgress
  }).current

  const onSnapToItem = useRef((index: number) => {
    setSelectedTabIndex(index)
  }).current

  return (
    <>
      <View style={styles.TabBar}>
        {tabsData.map((item: DeeplinkNavigationDataType, index: number) => (
          <CustomTouchable
            style={styles.TabBarItem}
            containerStyle={styles.TabBarItemContainer}
            animated={false}
            key={item.key}
            onPress={() => onTabPress(index)}
          >
            <TabTitle focused={index === selectedTabIndex} item={item} />
            {item.showNewTag ? <TabNewTag /> : null}
          </CustomTouchable>
        ))}
      </View>
      <Reanimated.View style={[styles.TabBarIndicator, { width: tabBarWidth / tabsData.length }, indicatorStyle]} />
      <ReanimatedCarousel
        ref={carouselRef}
        data={tabsData}
        renderItem={renderScreen}
        width={PAGE_WIDTH}
        panGestureHandlerProps={panGestureHandlerProps}
        onProgressChange={onProgressChange}
        autoPlay={false}
        onSnapToItem={onSnapToItem}
        loop={false}
        style={[styles.CarouselStyle, { height: height - TAB_BAR_HEIGHT }]}
      />
    </>
  )
}

export const HomeScreenTabView = (props: HomeTabViewProps): JSX.Element => {
  const { data, renderItem } = props
  const height = (data.sectionHeight * Device.screenWidth) / 430

  return (
    <View style={{ height }}>
      <CustomHomeTabView
        tabsData={data.items}
        height={height}
        renderScreen={({ item }) => <HomeTabScreen key={item.key} renderItem={renderItem} data={item} height={height} />}
      />
    </View>
  )
}

import { CustomImage, CustomTouchableOpacity, CustomView, ReanimatedCarousel } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device } from '@utils'
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { makeStyles } from './header-carousel.styles'
import { VideoHeader } from '../video-header'

interface IPaginationRef {
  setActiveIndex: FunctionType
}

interface IExtraParams {
  browserHeaderName?: string
}
interface IRedirectionParams {
  extraParams: IExtraParams
}
interface IListItem {
  imageUri: string
  videoUri?: string
  redirectionParams?: IRedirectionParams
}
interface PaginationProps {
  items: IListItem[]
  isFromAllStatesLeaderboard?: boolean
}
interface HomeCarouselProps {
  items: IListItem[]
  updateVideoUrl?: FunctionType
  isFromAllStatesLeaderboard?: boolean
}

const Pagination = forwardRef((props: PaginationProps, ref) => {
  const { items, isFromAllStatesLeaderboard } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const data = items || []

  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  return (
    <View style={[styles.PaginationContainer, isFromAllStatesLeaderboard ? styles.paginationBottomOffset : {}]}>
      {data.map((_: IListItem, index: number) => (
        <View key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </View>
  )
})

export const HeaderCarousel: React.FC<HomeCarouselProps> = (props: HomeCarouselProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { updatePlayBannerVideoUrl } = store.NPCStore
  const { items, updateVideoUrl = updatePlayBannerVideoUrl, isFromAllStatesLeaderboard } = props

  const paginationRef = useRef<IPaginationRef>(null)
  const currentActiveIndex = useRef(0)

  const isPagination = items?.length > 1
  const showVideoHeader = items?.length === 1 && items[0]?.videoUri

  const onProgressChange = useRef((_: number, absoluteProgress: number) => {
    const newActiveIndex = Math.round(absoluteProgress) % items.length
    if (newActiveIndex !== currentActiveIndex.current) {
      currentActiveIndex.current = newActiveIndex
      paginationRef.current?.setActiveIndex(newActiveIndex)
    }
  }).current

  const onPressBanner = (item: IListItem): void => {
    updateVideoUrl(item?.videoUri || '')
  }

  const renderItem = ({ item, index }: { item: IListItem; index: number }): React.JSX.Element => (
    <CustomTouchableOpacity disabled={!item.videoUri} onPress={() => onPressBanner(item)} style={styles.BannerContainer} key={index}>
      <CustomImage resizeMode={'contain'} style={styles.BannerStyle} source={{ uri: item?.imageUri }} />
    </CustomTouchableOpacity>
  )

  return (
    <CustomView style={styles.CarouselContainerStyle}>
      {showVideoHeader
        ? (
          <VideoHeader videoUri={items[0]?.videoUri || ''} imageUri={items[0]?.imageUri || ''} />
        )
        : (
          <>
            <ReanimatedCarousel
              loop={true}
              width={Device.screenWidth}
              autoPlay={true}
              data={items || []}
              renderItem={renderItem}
              autoPlayInterval={2000}
              panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
              onProgressChange={onProgressChange}
            />
            {isPagination ? <Pagination ref={paginationRef} items={items} isFromAllStatesLeaderboard={isFromAllStatesLeaderboard} /> : null}
          </>
        )}
    </CustomView>
  )
}

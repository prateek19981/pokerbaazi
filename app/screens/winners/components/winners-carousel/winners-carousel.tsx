import React, { useCallback, useEffect, useRef, useState } from 'react'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import {
  CustomText,
  CustomView,
  ReanimatedCarousel
} from '@components'
import { RootStore } from '@models'
import {
  Device,
  trackEventCleverTap
} from '@utils'
import { styles } from './winners-carousel.styles'
import { StyleProp, ViewStyle } from 'react-native'
import { Winner } from '../../winners'
import { winnersConfig } from '../../Config/winners-config'
import { TRACK_EVENTS } from '../../Events/events'
import { LastCard } from './cards/last-card'
import { WinnerCard } from './cards/winner-card'
import { StatsCard } from './cards/stats-card'

interface PaginationProps {
  section: Winner[]
  activeIndex: number
}

const Pagination = ({ section, activeIndex }: PaginationProps): React.JSX.Element => {
  const totalPages = section.length
  const {
    WinnerScreen: {
      carousel: { paginationDot }
    }
  } = winnersConfig

  const getVisibleIndices = (): number[] => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number): StyleProp<ViewStyle> => {
    const distance = Math.abs(activeIndex - index)
    if (distance === 0) return [styles.ActiveDot, { backgroundColor: paginationDot.dotsColor }]
    if (distance === 1) return [styles.NeighbourDot, { backgroundColor: paginationDot.dotsColor }]
    return [styles.FarDot, { backgroundColor: paginationDot.dotsColor }]
  }

  const visibleIndices = getVisibleIndices()

  return (
    <CustomView style={styles.PaginationContainer}>
      {visibleIndices.map((index) => (
        <CustomView key={index} style={getDotStyle(index)}>
          {activeIndex === index && <CustomText style={styles.ActiveText}>{`${index + 1}/${totalPages}`}</CustomText>}
        </CustomView>
      ))}
    </CustomView>
  )
}

export const WinnersCarousel = ({
  winners,
  activeIndex,
  setActiveIndex,
  setCurrentTournamentName,
  hideButtons,
  setIsShareModalOpen,
  storeData
}: {
  winners: Winner[]
  activeIndex: number
  setActiveIndex: (value: number) => void
  setCurrentTournamentName: (value: string) => void
  hideButtons: boolean
  setIsShareModalOpen: (value: boolean) => void
  storeData: RootStore
}): React.JSX.Element => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrollY = useSharedValue(0, true)
  const width = Device.screenWidth
  const carouselHeight = hideButtons ? 340 : 370
  const [lastHandledIndex, setLastHandledIndex] = useState<number | null>(null)
  const lastHandledIndexRef = useRef(lastHandledIndex)
  const lastIndexRef = useRef<number | null>(null)

  const carouselContainerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [-carouselHeight, 0, carouselHeight],
      [-carouselHeight, 0, carouselHeight],
      Extrapolation.CLAMP
    )
    const translateX = interpolate(scrollY.value, [-carouselHeight, 0, carouselHeight], [-20, 0, 20])
    return {
      transform: [{ translateY }, { translateX }],
      height: carouselHeight,
      marginBottom: 20
    }
  }, [carouselHeight])

  const carousalConfig = {
    parallaxScrollingOffset: hideButtons ? 20 : 50,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.9
  }

  const onProgressChange = useCallback(
    (_: number, absoluteProgress: number) => {
      const newActiveIndex = Math.round(absoluteProgress) % winners.length
      if (newActiveIndex !== lastHandledIndexRef.current) {
        if (lastIndexRef.current !== null) {
          trackEventCleverTap(TRACK_EVENTS.WINNER_CARD_SWIPED, storeData.AuthStore, {
            CardNumber: lastIndexRef.current + 1
          })
        }
        if (newActiveIndex !== activeIndex) {
          setActiveIndex(newActiveIndex)
          setCurrentTournamentName(winners[newActiveIndex]?.tournamentName)
        }
        lastIndexRef.current = newActiveIndex
        lastHandledIndexRef.current = newActiveIndex
        setLastHandledIndex(newActiveIndex)
      }
    },
    [winners, activeIndex, setActiveIndex, setCurrentTournamentName, storeData.AuthStore]
  )

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const renderItem = ({ item }: { item: any }): React.JSX.Element => {

    if (item.id == 'stats-card'){
      return <StatsCard {...item} />
    }
    else if (item.id == 'all-events-card') {
      return <LastCard
        cardNumber={item.cardNumber}
        hideButtons={hideButtons}
      />
    }
    else {
      return <WinnerCard
        name={item.name}
        amount={item.amount}
        city={item.city}
        state={item.state}
        userId={item.userId}
        username={item.username}
        tournamentId={item.tournamentId}
        avatarImage={item.avatarImage}
        profileImage={item.profileImage}
        setIsShareModalOpen={setIsShareModalOpen}
        cardNumber={item.cardNumber}
        hideButtons={hideButtons}  />
    }
  }

  return (
    <>
      <Reanimated.View style={[styles.Carousel, carouselContainerStyle]}>
        <ReanimatedCarousel
          height={carouselHeight}
          loop={false}
          width={width}
          autoPlay={false}
          enabled={!hideButtons}
          data={winners}
          renderItem={renderItem}
          vertical={false}
          mode="parallax"
          modeConfig={carousalConfig}
          panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
          onProgressChange={onProgressChange}
        />
      </Reanimated.View>
      {!hideButtons && <Pagination section={winners} activeIndex={activeIndex} />}
    </>
  )
}

import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { StyleProp, StyleSheet, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CustomButton, CustomFastText, CustomImage, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { getImage } from '@assets'
import { Device } from '@utils'
import { Api } from '@services'
import { ACTIVE_AVATAR } from '@constants'

import { MoneyMakerWinnerTile } from '../../../../screens/money-maker/components'
import { styles } from './daily-winner.styles'

export interface DailyWinnersProps {
  title: string
  description: string
}

type WinnerType = {
  amount: string
  userId: number
  username: string
  rank: number
  state: string
  image: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  dealDone: boolean
}

const carouselHeight = 465

const Pagination = ({ section, activeIndex }): React.JSX.Element => {
  const totalPages = section.length

  const getVisibleIndices = (): number[] => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number): StyleProp<ViewStyle> => {
    const distance = Math.abs(activeIndex - index)
    if (distance === 0) return [styles.ActiveDot]
    if (distance === 1) return [styles.NeighbourDot]
    return [styles.FarDot]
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

export const DailyWinners: FC<DailyWinnersProps> = (props) => {
  const { title, description } = props

  const navigation = useNavigation()
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [lastHandledIndex, setLastHandledIndex] = useState<number | null>(null)
  const lastHandledIndexRef = useRef(lastHandledIndex)
  const lastIndexRef = useRef<number | null>(null)
  const scrollY = useSharedValue(0)
  const [data, setData] = useState([])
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
    parallaxScrollingOffset: 16,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 1
  }
  const width = Device.screenWidth

  const onProgressChange = useCallback(
    (_: number, absoluteProgress: number) => {
      const newActiveIndex = Math.round(absoluteProgress) % data.length
      if (newActiveIndex !== lastHandledIndexRef.current) {
        if (newActiveIndex !== activeIndex) {
          setActiveIndex(newActiveIndex)
        }
        lastIndexRef.current = newActiveIndex
        lastHandledIndexRef.current = newActiveIndex
        setLastHandledIndex(newActiveIndex)
      }
    },
    [activeIndex, data]
  )

  const renderItem = ({ item, index }): React.JSX.Element => {
    const winners = item?.winners
    const tournamentId = item?.tournamentId
    return (
      <CustomView style={styles.CardContainer}>
        <CustomView style={styles.TournamentNameCont}>
          <CustomFastText numberOfLines={1} style={styles.TournamentName}>
            {item?.tournamentName}
          </CustomFastText>
          <CustomFastText numberOfLines={1} style={styles.Date}>
            {moment(item?.date).format('Do MMM')}
          </CustomFastText>
        </CustomView>
        {winners.map((item: WinnerType) => (
          <MoneyMakerWinnerTile
            key={index}
            prizeAmount={item.amount}
            winnerId={item.userId}
            winnerName={item.username}
            rank={item.rank}
            state={item.state}
            avatarId={item.image}
            activeAvatar={item.activeAvatar}
            avatarExternalImage={item.avatarExternalImage}
            isDeal={item.dealDone}
            isCarousel={false}
          />
        ))}
        <CustomButton
          onPress={() => {
            navigation.navigate('MoneyMakerWinnersFinalTable', { tournamentId: tournamentId })
          }}
          title={'Visit Final Table'}
          style={styles.FinalTableButton}
          titleStyle={styles.ButtonTitle}
        />
      </CustomView>
    )
  }

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        const data = await Api.getTcocTournamentWinners({ tournament_type: 'tcoc' })
        setData(data?.msg?.list)
      } catch (error) {
        console.log('Error =', error)
      }
    }

    fetchData()
  }, [])

  if (Array.isArray(data) && data.length == 0) {
    return null
  }

  return (
    <CustomView style={styles.Container}>
      <CustomImage resizeMode="stretch" source={getImage('image_tcoc_daily_winners')} style={StyleSheet.absoluteFillObject} />
      <CustomView style={styles.Container1}>
        <CustomText style={styles.Text1}>{title}</CustomText>
        <CustomText style={styles.Text2}>{description}</CustomText>
      </CustomView>
      <Reanimated.View style={[styles.Carousel, carouselContainerStyle]}>
        <ReanimatedCarousel
          height={carouselHeight}
          loop={false}
          width={width}
          autoPlay={false}
          enabled={true}
          data={data}
          renderItem={renderItem}
          vertical={false}
          mode="parallax"
          modeConfig={carousalConfig}
          panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
          onProgressChange={onProgressChange}
        />
      </Reanimated.View>
      {data.length > 1 ? <Pagination section={data} activeIndex={activeIndex} /> : null}
      <CustomButton
        onPress={() => {
          navigation.navigate('TcocDailyWinners')
        }}
        title={'View All'}
        style={styles.ViewAllEventButton}
        titleStyle={styles.ViewAllEventButtonText}
      />
    </CustomView>
  )
}

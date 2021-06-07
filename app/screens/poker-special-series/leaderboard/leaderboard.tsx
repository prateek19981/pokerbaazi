import React, { useCallback, useRef, useState, useEffect } from 'react'
import { convertNumberToCommasKLC, Device, images, deeplinkNavigate } from '@utils'
import { Animated, FlatList, Text, View, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'
import { AudioPlayerComponent, CardView, CustomImage, CustomSafeAreaView, LoadProgress, ScreenHeader } from '@components'
import { styles } from './leaderboard.style'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { AnimatedButton } from './components/animated-button/animated-button'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'

const badegesIndexImages = {
  0: images['image_leaderboard_badge_one'],
  1: images['image_leaderboard_badge_two'],
  2: images['image_leaderboard_badge_three']
}

const ITEM_HEIGHT = 125

const badgesIndex = [0, 1, 2]

const ANIMATION_DURATION = 150

export interface SpecialSeriesLeaderboardProps { }

export const Leaderboard: React.FunctionComponent<SpecialSeriesLeaderboardProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { tabsInfo, isLoading, isNPS } = store.PokerSpecialSeriesStore
  const leaderboard = tabsInfo?.leaderboard
  const segments = leaderboard?.leaderboards?.segments
  const initialFilter = segments?.[0].filterTitle
  const buttons = useRef([new Animated.Value(1)])
  const [filterSelected, setFilter] = useState(initialFilter)

  const MAIN_BANNER_WIDTH_ASPECT_RATIO = leaderboard?.mainBanner?.width / leaderboard?.mainBanner?.height
  const MAIN_BANNER_WIDTH = Device.screenWidth
  const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

  const renderItem = useCallback((item, index) => {
    const isNaN = Number.isNaN(Number(item.prize))
    return (
      <View style={styles.ItemContainer}>
        <CardView>
          <View style={[styles.SecondCardContainer, badgesIndex.includes(index) && { paddingVertical: 13.5 }]}>
            {badgesIndex.includes(index)
              ? <CustomImage style={styles.LeaderboardBadgeIcon} source={badegesIndexImages[index]} />
              : <Text style={styles.Rank}>#{item.rank}</Text>
            }
            <View style={styles.CashGameView}>
              {!isNaN && <CustomImage style={styles.CashGameIcon} source={images['image_cash_games_buyIn_icon']} />}
              <Text style={styles.Rank}>
                {isNaN ? item.prize : '\u20B9' + convertNumberToCommasKLC(item.prize)}
              </Text>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])

  useEffect(() => {
    if (leaderboard) {
      buttons.current = segments.map(el => new Animated.Value(el.filterTitle === initialFilter ? 1 : 0))
    }
  }, [leaderboard])

  const onPressButtonFilter = index => {
    const seletedFilterIndex = segments.findIndex(el => el.filterTitle === filterSelected)
    if (index === seletedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons.current[seletedFilterIndex]
    const animatedButton = buttons.current[index]

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }),
      Animated.timing(prevAnimatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }),
    ]

    Animated.parallel(animations).start(() => {
      setFilter(segments[index].filterTitle)
    })
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const ListHeaderComponent = () => <View style={styles.ListHeader} />

  const handleNavigateToDetails = (details) => {
    navigation.navigate('SpecialSeriesLeaderboardDetails', details)
  }

  if (!leaderboard && !isLoading) {
    return (
      <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </CustomSafeAreaView>
    )
  }

  const filteredData = leaderboard?.leaderboards?.segments?.find(a => a.filterTitle === filterSelected) || {}

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isNPS ? <AudioPlayerComponent playerType={'large'}/> : null}
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          {leaderboard?.mainBanner?.uri && (
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => deeplinkNavigate(navigation, leaderboard.mainBanner?.deeplinkParams, true)}
            >
              <CustomImage
                resizeMode={'contain'}
                style={{ width: MAIN_BANNER_WIDTH, height: MAIN_BANNER_HEIGHT }}
                source={{ uri: leaderboard.mainBanner?.uri }}
              />
            </TouchableOpacity>
          )}
          {leaderboard.banners && <TinyCarousel tournamentBanners={leaderboard.banners} />}
          <View style={styles.FilterButtonsView}>
            {segments.map((segment, index) => {
              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={buttons.current?.[index]}
                  title={segment.filterTitle}
                  displayTitle={segment.filterTitle}
                  iconPosition="right"
                  index={index}
                  onPress={onPressButtonFilter}
                />
              )
            })}
          </View>
          <View style={styles.SectionView} >
            <Text style={styles.SectionNameText}>{filteredData.name}</Text>
            <Text style={styles.DetailsText} onPress={() => handleNavigateToDetails(filteredData)} >Details</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.HeaderView}>
              <Text style={styles.HeaderTitle}>Rank</Text>
              <Text style={styles.HeaderTitle}>Prize</Text>
            </View>
            <FlatList
              data={filteredData.prizeList || []}
              ListHeaderComponent={ListHeaderComponent}
              renderItem={({ item, index }) => renderItem(item, index)}
              keyExtractor={(item, index) => String(index)}
              contentContainerStyle={styles.FlatListContentContainer}
              getItemLayout={getItemLayout}
              maxToRenderPerBatch={20}
              windowSize={50}
              ListEmptyComponent={
                <View style={styles.EmptyList}>
                  <Text style={styles.TextCaption}>Currently no leaderboad data available</Text>
                </View>
              }
            />
          </View>
        </>
      )}
    </CustomSafeAreaView>
  )
})

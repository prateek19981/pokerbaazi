import React, { useCallback, useRef, useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { Animated, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImage, LoadProgress, ScreenHeader, useNpsTabBarHeight } from '@components'
import { styles } from './leaderboard.style'
import FastImage from 'react-native-fast-image'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { AnimatedButton } from './components/animated-button/animated-button'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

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
  const tabBarHeight = useBottomTabBarHeight()
  const store = useStores()
  useNpsTabBarHeight(tabBarHeight)
  const navigation = useNavigation()
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const leaderboard = tabsInfo?.leaderboard
  const segments = leaderboard?.leaderboards?.segments
  const initialFilter = segments?.[0].filterTitle
  const buttons = useRef([new Animated.Value(1)])
  const [filterSelected, setFilter] = useState(initialFilter)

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
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </SafeAreaView>
    )
  }

  const filteredData = leaderboard?.leaderboards?.segments?.find(a => a.filterTitle === filterSelected) || {}

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          {leaderboard?.mainBannerUri && (
            <CustomImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.MainBanner}
              source={{ uri: leaderboard.mainBannerUri }}
            />
          )}
          <View style={styles.FilterButtonsView}>
            {segments.map(({ filterTitle }, index) => {
              const animatedValue = buttons.current?.[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={filterTitle}
                  displayTitle={filterTitle}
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
    </SafeAreaView>
  )
})

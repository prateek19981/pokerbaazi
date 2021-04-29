import React, { useCallback, useState, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { View, Text, FlatList, Animated } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader, CardView, LoadProgress } from '@components'
import { styles } from './leaderboard.style'
import FastImage from 'react-native-fast-image'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { AnimatedButton } from './components/animated-button/animated-button'

const cashGamesBuyInIcon = images['image_cash_games_buyIn_icon']

const badegesIndexImages = {
  0: images['image_leaderboard_badge_one'],
  1: images['image_leaderboard_badge_two'],
  2: images['image_leaderboard_badge_three']
}

const ITEM_HEIGHT = 125

const filters = [
  { title: 'NPS Podium', name: 'NPM Podium' },
  { title: 'Series', name: 'Series' },
  { title: 'Daily', name: 'Daily' },
]

const badgesIndex = [0, 1, 2]

const ANIMATION_DURATION = 150

export interface SpecialSeriesLeaderboardProps { }

export const Leaderboard: React.FunctionComponent<SpecialSeriesLeaderboardProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const leaderboard = tabsInfo?.leaderboard
  const buttons = useRef(filters.map(el => new Animated.Value(el.title === 'NPS Podium' ? 1 : 0))).current
  const timing = useRef(null)
  const [filterSelected, setFilter] = useState('NPS Podium')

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
              {!isNaN && <CustomImage style={styles.CashGameIcon} source={cashGamesBuyInIcon} />}
              <Text style={styles.Rank}>
                {isNaN ? item.prize : '\u20B9' + convertNumberToCommasKLC(item.prize)}
              </Text>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])

  const onPressButtonFilter = index => {
    if (timing.current) {
      timing.current.stop()
      timing.current = null
    }
    const seletedFilterIndex = filters.findIndex(el => el.title === filterSelected)
    if (index === seletedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons[seletedFilterIndex]
    const animatedButton = buttons[index]

    timing.current = [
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

    timing.current = Animated.parallel(timing.current).start(() => {
      setFilter(filters[index].title)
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
            {filters.map(({ title, name }, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
                  displayTitle={name}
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

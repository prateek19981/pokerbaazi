import React, { useRef, useEffect, useMemo, useCallback, useState, createRef } from 'react'
import {
  InteractionManager,
  Keyboard,
  ScrollView,
  StatusBar,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { styles } from './lobby-leaderboard.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { NavigationContainer, useFocusEffect, useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors, fonts } from '../../../app/theme'
import { BetterInput, LoadProgress, Placeholder, ScreenHeader, CardView } from '@components'
// import Svg, { Defs, Rect, LinearGradient, Stop, Ellipse } from 'react-native-svg'
import { useStores } from '@models'
import { types, getSnapshot } from 'mobx-state-tree'
import { Details, Entries } from '../home-tourney-details/components'
import { observer } from 'mobx-react-lite'
import LeaderBoardOne from './assets/winner-one-icon.svg'
import LeaderBoardTwo from './assets/winner-two-icon.svg'
import LeaderBoardThree from './assets/winner-three-icon.svg'
import { LeaderBoardGameType } from '../../models/leaderboard/constant'
import { SafeAreaView } from 'react-native-safe-area-context'
import { split } from 'ramda'
import { Touch } from 'react-powerplug'
import { translate } from '../../i18n'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { CustomImage } from '../../components/custom-image/custom-image'

const Tab = createMaterialTopTabNavigator()

const prizeIcon = images['image_buyIn_icon']

const MAX_SCROLL_ITEMS_OF_FLATLIST = 25

const ITEM_HEIGHT = 50

export interface TournamentLeaderboardProps {
}

export const TournamentLeaderboard: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()
  const [floatView, setFloatView] = useState(true)
  const flatListRef = useRef<FlatList>()

  const { showTourneyLoader, setShowTourneyLoader } = rootStore.HomeTourneysList
  const {
    isLoading,
    isLoadingUserList,
    fetchHeader,
    leaderboardHeader,
    leaderboarduserlist,
    fetchLeaderBoardUserLists,
    currentUser,
    setSelectedLeaderboardListIndex,
    updateHeaderOnClick,
    selectedIndex,
    topUsers,
    isHeaderFetched,
    updateLoaderStatus,
    updateLoaderUserStatus,
  } = rootStore.LeaderBoardStore

  const [active, setActive] = useState(false)

  useEffect(() => {
    // For immediately showing loader on tourney listing page when going back
    if (!showTourneyLoader && isLoading) {
      setShowTourneyLoader(true)
    }
  }, [isLoading])

  useEffect(() => {
    if (leaderboardHeader.length === 0) {
      fetchHeader('leaderboard', LeaderBoardGameType.Tournament)
    }

    return () => {
      updateHeaderOnClick(0)
      // setFloatView(true)
    }
  }, [])

  useEffect(() => {
    if (!active && isHeaderFetched) {
      (async () => {
        await fetchLeaderBoardUserLists('leaderboard', LeaderBoardGameType.Tournament)
        updateLoaderStatus(false)
        setActive(true)
      }
      )()
    }
  },
  [isHeaderFetched],
  )

  // console.log('lobby current user', currentUser.username)

  const keyboardHandler = () => {
    Keyboard.dismiss()
  }

  const onPressSelected = (index) => {
    setSelectedLeaderboardListIndex(index)
    navigation.navigate('LeaderboardUserModal')
  }

  const renderItem = useCallback((item, index) => {
    return (
      <TouchableOpacity style={styles.ItemContainer} onPress={() => onPressSelected(index)} activeOpacity={0.9}>
        {item.username === currentUser.username ? (
          <CardView style={styles.CardContainer}>
            <Svg height={60} width={Device.screenWidth - 40}>
              <Defs>
                <LinearGradient id='grad' x1='0' y1='0' x2='1' y2='0'>
                  <Stop offset='0' stopColor={colors.palette.blue01} stopOpacity='1' />
                  <Stop offset='1' stopColor={colors.palette.cyan37} stopOpacity='1' />
                </LinearGradient>
              </Defs>
              <Rect rx={6} ry={6} x='0' y='0' width='100%' height='60' fill='url(#grad)' />
            </Svg>
            <View style={styles.LinearGradientContainer}>
              <View style={styles.LinearGradientContentContainer}>
                <View style={styles.FistItemRowContent}>
                  <Text style={styles.LinearGradientText}>{item.rank}</Text>
                </View>
                <View style={styles.SecondItemRowContent}>
                  <Text style={styles.LinearGradientText}>{item.username} </Text>
                </View>
                <View style={styles.ThirdItemRowContent}>
                  <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(item.points, false, true)}</Text>
                </View>
                <View style={styles.FourthItemRowContent}>
                  <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
                  {currentUser.prize === ''
                    ? (<Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>)
                    : <Text style={styles.LinearGradientText}>{'\u20B9'}{convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}</Text>}
                </View>
              </View>
            </View>
          </CardView>
        ) : (
          <CardView style={styles.CardContainer}>
            <View style={styles.FistItemRowContent}>
              <Text style={styles.TextParagraph}>{item.rank}</Text>
            </View>
            <View style={styles.SecondItemRowContent}>
              <Text style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>{item.username} </Text>
            </View>
            <View style={styles.ThirdItemRowContent}>

              <Text style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(item.points, false, true)}</Text>
            </View>
            <View style={styles.FourthItemRowContent}>
              <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
              {item.prize === ''
                ? (<Text style={styles.TextPrimaryLevel}>{'\u20B9'} 0</Text>)
                : <Text style={styles.TextPrimaryLevel}>{'\u20B9'}{convertNumberToCommasKLC(item.prize.split(' ')[0], true, false)}</Text>}
            </View>
          </CardView>
        )}
      </TouchableOpacity>
    )
  }, [])

  const scrollToIndex = (index: number) => {
    const Remainder = index % MAX_SCROLL_ITEMS_OF_FLATLIST
    const MaxRoundOfScroll = Math.floor(index / MAX_SCROLL_ITEMS_OF_FLATLIST) + 1
    for (let i = 1; i <= MaxRoundOfScroll; i++) {
      if (i === MaxRoundOfScroll) {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index })
        }, i * 200)
      } else {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index: i * MAX_SCROLL_ITEMS_OF_FLATLIST })
        }, i * 200)
      }
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const onViewRef = React.useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item) => {
      // console.log('abc', item)
      return item.item.rank === currentUser.rank

    })
    // console.log("Current Index", currentIndex, +new Date())
    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      // console.log("123456", floatView)
      setFloatView(true)
    }
    // Use viewable items in state or as intended
  })
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 })
  // console.log('topuser', leaderboarduserlist)
  return (
    // <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboards'} />
      {isLoading ? <LoadProgress /> : (
        <>
          <View>
            <ScrollView
              horizontal={true}
              overScrollMode={'always'}
              showsHorizontalScrollIndicator={false}
            >
              {leaderboardHeader ? leaderboardHeader.map((item, i) => {
                return (
                  <TouchableOpacity onPress={() => {
                    updateHeaderOnClick(i)
                    fetchLeaderBoardUserLists('leaderboard', LeaderBoardGameType.Tournament)
                    setFloatView(true)
                    // scrollToIndex(0)
                    leaderboarduserlist.length && flatListRef.current.scrollToIndex({ index: 0 })
                  }}
                  key={i}
                  style={i === selectedIndex ? styles.ActiveTournamentFilterView : styles.TournamentFilterView}
                  activeOpacity={0.9}>
                    <Text style={i === selectedIndex ? styles.ActiveTournamentFilterText : styles.TournamentFilterText}>{item.name}</Text>
                  </TouchableOpacity>
                )

              }) : null}
            </ScrollView>
          </View>
          {active && leaderboarduserlist.length ? <View style={styles.WinnerTopContainer}>
            <View style={styles.TopWinnerView}>
              <View style={styles.BadgeInnerView}>
                <Text style={styles.WinnerName}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}>{topUsers['rank2'].username}</Text>
                <TouchableOpacity
                  style={styles.BadgeView}
                  activeOpacity={0.9}
                  onPress={() => {
                    navigation.navigate('LeaderboardUserModal', { rankName: 'rank2' })
                  }}>
                  <LeaderBoardTwo style={styles.Badge} />
                  <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank2'].prize.split(' ')[0], true, false)}</Text>
                  <View style={{ position: 'absolute', top: 110, alignSelf: 'center', alignItems: 'center' }}>
                    <Text style={styles.Points}>{convertNumberToCommasKLC(topUsers['rank2'].points, false, true)}</Text>
                    <Text style={styles.PointsText}>Points</Text>
                  </View>

                </TouchableOpacity>
              </View>
              <View style={styles.BadgeTopWinner}>
                <Text style={styles.WinnerName}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}>{topUsers['rank1'].username}</Text>
                <TouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => {
                  navigation.navigate('LeaderboardUserModal', { rankName: 'rank1' })
                }}>
                  <LeaderBoardOne style={styles.Badge} />
                  <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank1'].prize.split(' ')[0], true, false)}</Text>
                  <View style={{ position: 'absolute', top: 110, alignSelf: 'center', alignItems: 'center' }}>
                    <Text style={styles.Points}>{convertNumberToCommasKLC(topUsers['rank1'].points, false, true)}</Text>
                    <Text style={styles.PointsText}>Points </Text>
                  </View>
                </TouchableOpacity>

              </View>
              <View style={styles.BadgeInnerView}>
                <Text style={styles.WinnerName}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}>{topUsers['rank3'].username}</Text>
                <TouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => {
                  navigation.navigate('LeaderboardUserModal', { rankName: 'rank3' })
                }}>
                  <LeaderBoardThree style={styles.Badge} />
                  <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank3'].prize.split(' ')[0], true, false)}</Text>
                  <View style={{ position: 'absolute', top: 110, alignSelf: 'center', alignItems: 'center' }}>
                    <Text style={styles.Points}>{convertNumberToCommasKLC(topUsers['rank3'].points, false, true)}</Text>
                    <Text style={styles.PointsText}>Points</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View> : null}

          <View style={{ flex: 1 }}>
            {active && leaderboarduserlist.length ? <View style={styles.HeaderContentContainer}>
              <View style={styles.RankContainer}>
                <Text style={styles.TextCaption}>Rank</Text>
              </View>
              <View style={[styles.RankContainer, { alignItems: 'flex-start', marginLeft: 15 }]}>
                <Text style={styles.TextCaption}>Player</Text>
              </View>
              <View style={[styles.RankContainer, styles.ML20]}>
                <Text style={styles.TextCaption}>Points</Text>
              </View>
              <View style={styles.RankContainer}>
                <Text style={[styles.TextCaption, styles.MR10]}>Prize</Text>
              </View>
            </View> : null}
            {active &&
            <FlatList
              viewabilityConfig={viewConfigRef.current}
              onViewableItemsChanged={onViewRef.current}
              ref={flatListRef}
              data={leaderboarduserlist}
              renderItem={({ item, index }) => renderItem(item, index)}
              getItemLayout={getItemLayout}
              keyExtractor={item => String(item.rank)}
              refreshing={isLoadingUserList}
              onRefresh={async () => {
                await fetchHeader('leaderboard', LeaderBoardGameType.Tournament)
                await fetchLeaderBoardUserLists('leaderboard', LeaderBoardGameType.Tournament)
                setFloatView(true)
                updateLoaderStatus(false)
              }
              }
              contentContainerStyle={styles.FlatListContentContainer}
              ListEmptyComponent={
                <View style={styles.EmptyList}>
                  <Text style={styles.TextPrimaryBlack}>There is no entries</Text>
                </View>
              }
            />}
            {/* {console.log('abcdddd', currentUser)} */}
            {active && floatView && currentUser.username ? <TouchableOpacity onPress={
              () => {
                if (currentUser.rank) {
                  scrollToIndex(parseInt(currentUser.rank) - 5)
                  setFloatView(false)
                } else {
                  rootStore.ToasterStore.addSnackbar(translate('accountApi.failedToBeTopUser'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
                }
              }
            }
            style={styles.floatView}
            activeOpacity={0.9}>
              <View style={styles.MRB12}>
                <Svg height={56} width={Device.screenWidth - 40}>
                  <Defs>
                    <LinearGradient id='grad' x1='0' y1='0' x2='1' y2='0'>
                      <Stop offset='0' stopColor={colors.palette.blue01} stopOpacity='1' />
                      <Stop offset='1' stopColor={colors.palette.cyan2C} stopOpacity='1' />
                    </LinearGradient>
                  </Defs>
                  <Rect rx={6} ry={6} x='0' y='0' width='100%' height='56' fill='url(#grad)' />
                </Svg>
                <View style={styles.LinearGradientContainer}>
                  <View style={styles.LinearGradientContentContainer}>
                    <View style={styles.FistItemRowContent}>
                      <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>
                    </View>
                    <View style={styles.SecondItemRowContent}>
                      <Text style={styles.LinearGradientText}
                        numberOfLines={1}
                        ellipsizeMode={'tail'}>{currentUser.username} </Text>
                    </View>
                    <View style={styles.ThirdItemRowContent}>
                      <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(currentUser.points, false, true)}</Text>
                    </View>
                    <View style={styles.FourthItemRowContent}>
                      <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
                      {currentUser.prize === ''
                        ? (<Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>)
                        : <Text style={styles.LinearGradientText}>{'\u20B9'}{convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}</Text>}
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity> : null}
          </View>
        </>)}
    </View>
  )
})

import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList, Text, View } from 'react-native'
import { CardView, CustomImage, GenericErrorLottie, HorizontalFilter, LoadProgress, ScreenHeader } from '@components'
import { makeStyles } from './complete-leaderboard-listing.styles'
import { colors, useTheme } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

const gameTypeBadge = {
  texas: {
    backgroundColor: colors.palette.blue04,
  },
  plo: {
    backgroundColor: colors.palette.redA80,
  },
}

const gameTypeInfoBg = {
  texas: {
    backgroundColor: colors.palette.blueF4,
  },
  plo: {
    backgroundColor: colors.palette.redFFF,
  },
}

enum GAME_VARIANT {
  texas = `HOLD'EM`,
  plo = 'PLO',
}

const filters = [
  { title: 'recentlyFinished', name: 'Recently Finished', key: 'recentlyFinished' },
  { title: 'winningHighToLow', name: 'Winnings (High to low)', key: 'winningHighToLow' },
  { title: 'texas', name: 'Texas', key: 'texas' },
  { title: 'plo', name: 'Plo', key: 'plo' },
]

interface CompleteLeaderboardListItemProps {
  gameType: string
  coins: number
  name: string
  rank: number
  winnings: number
  desc: string
  onItemPress: () => void
}

export const CompleteLeaderboardListItem: FunctionComponent<CompleteLeaderboardListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { gameType, coins, name, rank = 'N/R', winnings = 0, desc, onItemPress } = props

  const stats = [
    {
      title: 'My Winnings',
      icon: 'image_cash',
      value: convertNumberToCommasKLC(winnings, false, true)
    },
    {
      title: 'My Coins',
      icon: 'image_coin_stack_icon',
      value: convertNumberToCommasKLC(coins, false, true)
    },
    {
      title: 'My Rank',
      icon: 'image_rank_icon',
      value: rank
    },
  ]

  return (
    <CardView
      style={styles.CardContainer}
      isTouchable={true}
      onPress={onItemPress}
    >
      <View>
        <Text style={styles.TitleText}>{name}</Text>
        <Text style={styles.DescriptionText}>{desc}</Text>
      </View>
      <View style={[styles.StatContainer, gameTypeInfoBg[gameType]]}>
        {stats.map((info, index) => (
          <View key={`state-${index}`}>
            <Text style={styles.StatDescriptionText}>{info.title}</Text>
            <View style={styles.StatDataWrapper}>
              <CustomImage style={styles.StatIcon} source={images[info.icon]}/>
              <Text style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={[styles.GameTypeBadge, gameTypeBadge[gameType]]}>
        <Text style={styles.GameTypeBadgeText}>{GAME_VARIANT[gameType]}</Text>
      </View>
    </CardView>
  )
}

interface CompleteLeaderboardListingProps {
  route:any
}

export const CompleteLeaderboardListing = observer((props:CompleteLeaderboardListingProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { finishedLeaderboard } = store.LeaderboardStore

  const [filteredList, setFilteredList] = useState([])
  const [selectedFilters, setSelectedFilters] = useState({ recentlyFinished: true })
  const [isLoading, setLoading] = useState(false)

  const applyFilter = (appliedFilter) => {
    const { texas, plo, winningHighToLow, recentlyFinished } = appliedFilter
    const selectedGameType = texas ? 'texas' : plo ? 'plo' : ''
    const list = finishedLeaderboard.filter(item => (item.gameType === selectedGameType || !selectedGameType))
    if (winningHighToLow) {
      list.sort((item1, item2) => item2.winnings - item1.winnings)
    }
    if (recentlyFinished) {
      list.sort((item1, item2) => +new Date(item2.endDate) - +new Date(item1.endDate))
    }
    setFilteredList(list)
  }
  useEffect(() => {
    (async() => {
      setLoading(true)
      const list = await store.LeaderboardStore.fetchFinishedLeaderboard(props?.route?.params?.promotionType)
      setFilteredList(list)
      setLoading(false)
    })()
  }, [])

  const onFilterPress = (key, value) => {
    let filter = {}
    if (['texas', 'plo'].includes(key)) {
      filter = { ...selectedFilters, texas: false, plo: false, [key]: value }
      setSelectedFilters({ ...selectedFilters, texas: false, plo: false, [key]: value })
    }
    if (['winningHighToLow', 'recentlyFinished'].includes(key)) {
      filter = { ...selectedFilters, winningHighToLow: false, recentlyFinished: false, [key]: value }
      setSelectedFilters({ ...selectedFilters, winningHighToLow: false, recentlyFinished: false, [key]: value })
    }
    applyFilter(filter)
  }

  const onItemPress = (item) => {
    const { id, name, startDate, endDate } = item
    store.LeaderboardStore.setHeaderOnClick(id)

    const startTime = moment(new Date(moment(startDate)), 'HH:mm:ss').format('hh:mm A')
    const endTime = moment(new Date(moment(endDate)), 'HH:mm:ss').format('hh:mm A')
    const desc = `${moment(startDate).format('DD-MM-yyyy')} (${startTime} to ${endTime})`

    navigation.navigate('LeaderboardInfo', {
      gameType: "cash",
      startingIn: "Finished",
      isIntervalActive: false,
      leaderBoardFinished: true,
      isAfterStartTime: true,
      overrideParams: [{ key: 'leaderboard_id', value: id }],
      title: name,
      desc
    })
  }

  const renderItem = useCallback(({ item }) => {
    return (<CompleteLeaderboardListItem {...item} onItemPress={() => { onItemPress(item) }} />)
  }, [])

  const ListEmptyComponent = () => (
    <GenericErrorLottie
      detail={'No completed leaderboards available'}
      lottieSource={images['image_no_leaderboard']}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
      onPress={() => {
        navigation.navigate('BrowserView', {
          uri: config.CASH_PROMOTIONS_OFFERS,
          title: 'Promotions',
        })
      }}
    />
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Completed Leaderboards'} />
      {isLoading ? (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      ) : (
        <>
          <HorizontalFilter selectedFilters={selectedFilters} filters={filters} onFilterPress={onFilterPress}/>
          <FlatList
            keyExtractor={(item, index) => (`${item['transId']}${index}`)}
            data={filteredList}
            renderItem={renderItem}
            onEndReached={() => {}}
            ListEmptyComponent={ListEmptyComponent}
          />
        </>
      )}
    </View>
  )
})

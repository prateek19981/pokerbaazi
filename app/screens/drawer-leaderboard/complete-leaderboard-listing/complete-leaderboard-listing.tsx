import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, FilterButtons, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { colors, useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { config } from '@config'

import { makeStyles } from './complete-leaderboard-listing.styles'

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
        <CustomText style={styles.TitleText}>{name}</CustomText>
        <CustomText style={styles.DescriptionText}>{desc}</CustomText>
      </View>
      <View style={[styles.StatContainer, gameTypeInfoBg[gameType]]}>
        {stats.map((info, index) => (
          <View key={`state-${index}`}>
            <CustomText style={styles.StatDescriptionText}>{info.title}</CustomText>
            <View style={styles.StatDataWrapper}>
              <CustomImage style={styles.StatIcon} source={images[info.icon]}/>
              <CustomText style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</CustomText>
            </View>
          </View>
        ))}
      </View>
      <View style={[styles.GameTypeBadge, gameTypeBadge[gameType]]}>
        <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT[gameType]}</CustomText>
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

  const promotionType = props?.route?.params?.promotionType
  const selectedPromotionIndex = props?.route?.params?.selectedPromotionIndex
  const { filteredFinishedLeaderBoard, finishedLeaderboardFilterDetails } = store.LeaderboardStore

  const [isLoading, setLoading] = useState(false)

  useEffect(() => {
    (async() => {
      setLoading(true)
      await store.LeaderboardStore.fetchFinishedLeaderboard(promotionType)
      setLoading(false)
    })()

    return () => {
      store.LeaderboardStore.finishedLeaderboardFilterDetails.clearFilters()
    }

  }, [])

  const onItemPress = (item) => {
    const { id, name, startDate, endDate } = item

    const startTime = formatDate(startDate, DATE_FORMAT.hh_mm_A, DATE_FORMAT.HH_mm_ss)
    const endTime = formatDate(endDate, DATE_FORMAT.hh_mm_A, DATE_FORMAT.HH_mm_ss)
    const desc = `${formatDate(startDate, DATE_FORMAT.DD_MM_yyyy_DASH)} (${startTime} to ${endTime})`

    navigation.navigate('LeaderboardInfo', {
      gameType: 'cash',
      startingIn: 'Finished',
      isIntervalActive: false,
      leaderBoardFinished: true,
      isAfterStartTime: true,
      overrideParams: { leaderboard_id: id },
      title: name,
      promotionType,
      selectedPromotionIndex,
      groupId: id,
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
      {
        isLoading ? (
          <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
        ) : (
        <>
          <View style={styles.FilterContainer}>
            <FilterButtons filters={finishedLeaderboardFilterDetails.filters} onFilterPress={store.LeaderboardStore.finishedLeaderboardFilterDetails.applyFilter}/>
          </View>
          <FlatList
            keyExtractor={(item, index) => (`${item['transId']}${index}`)}
            data={filteredFinishedLeaderBoard}
            renderItem={renderItem}
            onEndReached={() => {}}
            ListEmptyComponent={ListEmptyComponent}
          />
        </>
        )}
    </View>
  )
})

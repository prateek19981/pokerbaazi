import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  Text,
  FlatList,
  InteractionManager,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { CardView, GenericErrorLottie, IconAvatar, LoadProgress, ScreenHeader, useToaster } from '@components'

import { convertNumberToCommasKLC, images } from '@utils'
import SmallCupIcon from '../assets/small-cup-icon.svg'
import { styles } from '../components/leaderboard-tab.style'
import { FilterButtons } from '../components/filter-buttons/filter-buttons'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { translate } from '../../../i18n'

import { useStores } from '@models'
import { URL } from '../../static-screen-urls'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'

export interface TourneyLeaderboard {}

const ITEM_HEIGHT = 274
const noResultsImage = images['image_no_leaderboard']
const ScreenID = 'cashLeaderboard'

export interface CashLeaderboardProps {
}

export const CashLeaderboard: React.FunctionComponent<CashLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [active, setActive] = useState(false)
  const [leaderboardGroup, setLeaderboardGroup] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const leaderboardCashListBanners = rootStore?.AppConfigStore?.banners?.leaderboardCashList

  const {
    fetchHeader,
    updateHeaderOnClick,
    updateleaderboardTypeDetails,
    cashData,
  } = rootStore.LeaderBoardStore

  const fetch = async () => {
    await fetchHeader(ScreenID, LeaderBoardGameType.Cash)
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => { task.cancel() }
  }, [])

  useEffect(() => {
    setLeaderboardGroup(cashData)
  }, [cashData])

  useEffect(() => {
    if (filter === 'texas') {
      const texasHoldem = cashData.filter((item) => {
        return item.gameType === 'texas'
      })
      setLeaderboardGroup(texasHoldem)
    } else if (filter === 'plo') {
      const plo = cashData.filter((item) => {
        return item.gameType === 'plo'
      })
      setLeaderboardGroup(plo)
    } else {
      setLeaderboardGroup(cashData)
    }
  }, [filter])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }
  const showFilterData = (filterType) => {
    setFilter(filterType)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardAvailable`)}
      lottieSource={noResultsImage}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noCashLeaderBoardAvailableActiontext`)}
      onPress={() => { navigation.navigate('BrowserView', { uri: URL.CASH_PROMOTIONS_OFFERS, title: 'Promotions' }) }}
    />
  )

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView style={styles.CardConatiner} isTouchable={true} onPress={() => {
        updateHeaderOnClick(item.id)
        updateleaderboardTypeDetails(LeaderBoardGameType.Cash)
        navigation.navigate('LeaderboardInfo', { gameType: LeaderBoardGameType.Cash }) }}>
        <View>
          <View style={styles.CardName}>
            <Text style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>{item.name}</Text>
            <Icon name={'ios-arrow-forward'} size={14} />
          </View>

          <View style={{ width: 283 }}>
            <Text style={styles.Description} numberOfLines={2}>{item.description}</Text>
          </View>
          <View style={styles.ValueConatiner}>
            <View>
              <View style={styles.ItemContainer}>
                <SmallCupIcon/>
                <Text style={styles.ValueText}> {convertNumberToCommasKLC(item.prizePool, false, true)}</Text>
              </View>
              <Text style={styles.ItemText}>Prize Pool</Text>
            </View>
            <View>
              <View style={styles.ItemContainer}>
                <Icon name={'player-icon'} color={colors.palette.greyA2}/>
                <Text style={styles.ValueText}> {item.paidPlaces}</Text>
              </View>
              <Text style={styles.ItemText}>Places Paid</Text>
            </View>
          </View>
        </View>

      </CardView>

    )
  }, [])

  return (
    <View style={styles.Container}>
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} />}
      <View style={[styles.FilterContainer, leaderboardCashListBanners && styles.FilterContainerBanners]}>
        <FilterButtons
          filters={['All', 'Texas', 'PLO']} toggleData={showFilterData}
        />
      </View>

      <View style={styles.FlatListContainer}>
        {isLoading ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              data={leaderboardGroup}
              getItemLayout={getItemLayout}
              renderItem={renderItem}
              keyExtractor={(item) => String(item.id)}
              onEndReachedThreshold={0.7}
              ListEmptyComponent={listEmptyComponent}
            />
          )
        }
      </View>
    </View>
  )
})

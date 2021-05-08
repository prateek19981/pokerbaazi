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
import { CardView, GenericErrorLottie, LoadProgress, useToaster } from '@components'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import SmallCupIcon from '../assets/small-cup-icon.svg'
import { styles } from './leaderboard-tab.style'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { translate } from '../../../i18n'

import { useStores } from '@models'
import { URL } from '../../static-screen-urls'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'

export interface TourneyLeaderboard {}

const ITEM_HEIGHT = 274
const noResultsImage = images['image_no_leaderboard']
const ScreenID = 'tournamentLeaderboard'

export interface TournamentLeaderboardProps {
}

export const TournamentLeaderboard: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchHeader,
    updateHeaderOnClick,
    tournamentData,
    updateleaderboardTypeDetails
  } = rootStore.LeaderBoardStore

  const leaderboardTournamentListBanners = rootStore?.AppConfigStore?.banners?.leaderboardTournamentList

  useToaster(ScreenID, rootStore.LeaderBoardStore)

  const fetch = async () => {
    await fetchHeader(ScreenID, LeaderBoardGameType.Tournament)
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

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView style={styles.CardConatiner} isTouchable={true} onPress={() => {
        updateHeaderOnClick(item.id)
        updateleaderboardTypeDetails(LeaderBoardGameType.Tournament)
        navigation.navigate('LeaderboardInfo', { gameType: LeaderBoardGameType.Tournament }) }}>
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

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardAvailable`)}
      lottieSource={noResultsImage}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noTourneyLeaderBoardAvailableActiontext`)}
      onPress={() => { navigation.navigate('BrowserView', { uri: URL.TOURNAMENT_PROMOTIONS_OFFERS, title: 'Promotions' }) }}
    />
  )

  return (
    <View style={styles.Container}>
      {leaderboardTournamentListBanners && <TinyCarousel tournamentBanners={leaderboardTournamentListBanners} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              data={tournamentData}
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

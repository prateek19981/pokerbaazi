import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  FlatList,
  ActivityIndicator,
} from 'react-native'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
// import { useStores } from "../../models"
import { colors, fonts, Icon } from '@theme'
import { styles } from '../lobby-winners/lobby-winners.styles'
import { CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { useStores } from '@models'
import { NavigationActions } from 'react-navigation'
import { URL } from '../static-screen-urls'
import TotalPrize from './assets/prize/total-prize.svg'
import moment from 'moment'
import { convertNumberToCommasKLC } from '@utils'

// import navigate = NavigationActions.navigate

export interface LobbyWinners {}
const ScreenId = 'LobbyWinners'

export const LobbyWinners: React.FunctionComponent<LobbyWinners> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const [refreshing, setRefreshing] = useState(false)
  const [initialLoader, setInitialLoader] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const ref = useRef({ offset: 0 }).current
  const { fetchHeader, winnersList, fetchUserDetails, loadMore } = store.WinnersStore
  const authDetails = store.AuthDetails
  // Pull in navigation via hook

  const [innerItem, setItem] = useState([1, 2, 3, 4, 5])

  const navigation = useNavigation()

  useToaster(ScreenId, store.WinnersStore)

  const fetch = async (ScreenID, offset = 0, limit = 10) => {
    await fetchHeader(ScreenID, offset, limit)
  }

  useFocusEffect(React.useCallback(() => {
    (async () => {
      setInitialLoader(true)
      await fetch(ScreenId)
      setInitialLoader(false)
    })()
    // fetchHeader('LobbyWinners')

  }, []))

  const onRefresh = async () => {
    ref.offset = 0
    setRefreshing(true)
    await fetch(ScreenId)
    setRefreshing(false)
  }

  const renderFooterListComponent = () => {
    return (
      isLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size="large" />
      </View> : null
    )
  }

  const onEndReached = async () => {
    if (loadMore) {
      ref.offset = ref.offset + 1
      setIsLoading(true)
      await fetch(ScreenId, ref.offset)
      setIsLoading(false)
    }
  }

  const tourneyWinners = useCallback((item, index) => {
    return (
      <CardView style={styles.Margin}>
        <View>
          <View style={styles.TourneyDetailContainer}>
            <Text style={styles.TourneyName}>{item.tournamentName}</Text>
            <Text style={styles.TourneyDate}>{moment(item.date).format('Do, MMM')}</Text>
          </View>

          <View style={styles.BreakLine} />
          <View style={styles.TourneyAmountContainer}>
            <Image source={require('./assets/prize/total-prize.png')} />
            <Text style={styles.TourneyAmount}>{convertNumberToCommasKLC(item.prize, true, false)}</Text>
          </View>

          <ScrollView horizontal={true}
            style={styles.InnerCardContainer}
            showsHorizontalScrollIndicator={false}>
            {item.winners.map((item, i) => {
              return (
                <CardView key={i}
                  style={styles.InnerCard}
                  isTouchable={true}
                  onPress={() => navigation.navigate('LobbyWinnersModal', { winnerId: item.winnerId })}>
                  <View style={styles.PH}>
                    <Text style={styles.Rank}>
                        Rank #{item.rank}
                    </Text>
                    <Text style={styles.UserName}>
                      {item.userName}
                    </Text>
                    <Image
                      source={require('../../theme/icons/player-icon.svg')}
                      style={styles.Avatar} />
                  </View>

                  <View style={styles.InnerCardBottom}>
                    <Text style={styles.WinningAmount}>
                        Won {'\u20B9'}{convertNumberToCommasKLC(item.amount, true, false)}
                    </Text>
                  </View>

                </CardView>
              )
            },
            )}
          </ScrollView>
        </View>

      </CardView>
    )
  }, [winnersList])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Winners'}
        // leftComponent={null}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
      />
      <View style={styles.FF}>
        <Text style={styles.HeadingText}>
          Last 30 Days Winners
        </Text>
        {initialLoader ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              data={winnersList}
              renderItem={({ item, index }) => tourneyWinners(item, index)}
              keyExtractor={(item, index) => String(index)}
              onRefresh={onRefresh}
              refreshing={refreshing}
              ListFooterComponent={renderFooterListComponent}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.9}
            />
          )
        }
      </View>
    </View>
  )
})

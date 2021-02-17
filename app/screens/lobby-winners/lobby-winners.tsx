import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  FlatList,
  ActivityIndicator,
} from 'react-native'
import { useNavigation, useFocusEffect, useScrollToTop } from '@react-navigation/native'
import { colors, fonts, Icon } from '@theme'
import { styles } from '../lobby-winners/lobby-winners.styles'
import { CardView, IconAvatar, LoadProgress, ScreenHeader, useToaster } from '@components'
import { useStores } from '@models'
import { URL } from '../static-screen-urls'
import TotalPrize from './assets/prize/total-prize.svg'
import moment from 'moment'
import { convertNumberToCommasKLC, images } from '@utils'
import AsyncStorage from '@react-native-community/async-storage'
import { CustomImage } from '../../components/custom-image/custom-image'

export interface LobbyWinners {}
const ITEM_HEIGHT = 274

const ScreenId = 'LobbyWinners'

export const LobbyWinners: React.FunctionComponent<LobbyWinners> = observer(() => {
  const store = useStores()
  const scrollViewRef = React.useRef(null)
  const [refreshing, setRefreshing] = useState(false)
  const [active, setActive] = useState(false)
  const ref = useRef({ offset: 0 }).current

  const {
    fetchHeader,
    winnersList,
    fetchUserDetails,
    loadMore,
    updateLoadingStatus,
    isLoading,
  } = store.WinnersStore
  const authDetails = store.AuthDetails
  const navigation = useNavigation()

  useToaster(ScreenId, store.WinnersStore)

  const fetch = async (ScreenID, offset = 0, limit = 10) => {
    await fetchHeader(ScreenID, offset, limit)
  }

  useFocusEffect(useCallback(() => {
    (async () => {
      const tab = await AsyncStorage.getItem('winnerScreen')
      if (tab === null) {
        updateLoadingStatus(true)
        await fetch(ScreenId)
        await AsyncStorage.setItem('winnerScreen', 'true')
        setActive(true)
      }
    })()
    return () => {
      scrollViewRef?.current && scrollViewRef.current.scrollToIndex({ index: 0 })
    }
  }, []))

  const onRefresh = async () => {
    ref.offset = 0
    setRefreshing(true)
    await fetch(ScreenId)
    setRefreshing(false)
  }

  const renderFooterListComponent = () => {
    return (
      loadMore ? <View style={styles.FooterLoader}>
        <ActivityIndicator size='large' />
      </View> : null
    )
  }

  const onEndReached = async () => {
    if (loadMore) {
      ref.offset = ref.offset + 1
      // updateLoadingStatus(true)
      await fetch(ScreenId, ref.offset)
      updateLoadingStatus(false)
    }
  }

  const tourneyWinners = useCallback(({ item, index }) => {
    return (
      <CardView style={styles.Margin}>
        <View>
          <View style={styles.TourneyDetailContainer}>
            <Text style={styles.TourneyName} ellipsizeMode={'tail'} numberOfLines={1}>{item.tournamentName}</Text>
            <Text style={styles.TourneyDate}>{moment(item.date).format('Do, MMM')}</Text>
          </View>

          <View style={styles.BreakLine} />
          <View style={styles.TourneyAmountContainer}>
            <CustomImage style={styles.TotalPrize} source={images['image_tourney_cup']} />
            <Text style={styles.TourneyAmount}>{'\u20B9'}{convertNumberToCommasKLC(item.prize, true, false)}</Text>
          </View>
          <View style={styles.PH}>
            <ScrollView horizontal={true}
              style={styles.InnerCardContainer}
              showsHorizontalScrollIndicator={false}>
              {item.winners.map((item, i) => {
                return (
                  <CardView key={i}
                    style={styles.InnerCard}
                    isTouchable={true}
                    onPress={() => navigation.navigate('LobbyWinnersModal', {
                      winnerId: item.winnerId,
                      userName: item.userName,
                    })}>
                    <View style={styles.PH}>
                      <Text style={styles.Rank}>
                          Rank #{item.rank}
                      </Text>
                      <Text style={styles.UserName} numberOfLines={1} ellipsizeMode={'tail'}>
                        {item.userName}
                      </Text>
                      <View>
                        <IconAvatar icon={'avatar-' + item.image} style={styles.Avatar}/>
                      </View>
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

        </View>

      </CardView>
    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Winners'}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
      />
      <View style={styles.FF}>
        <Text style={styles.HeadingText}>
          Last 30 Days Winners
        </Text>
        {isLoading ? (<LoadProgress visible={true} />)
          : (
            <FlatList
              data={winnersList}
              ref={scrollViewRef}
              getItemLayout={getItemLayout}
              renderItem={tourneyWinners}
              keyExtractor={(item, index) => String(index)}
              onRefresh={onRefresh}
              refreshing={refreshing}
              ListFooterComponent={renderFooterListComponent}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.7}
            />
          )
        }
      </View>
    </View>
  )
})

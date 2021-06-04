import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../lobby-winners/lobby-winners.styles'
import { CardView, IconAvatar, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import TotalPrize from './assets/prize/total-prize.svg'
import { Tooltip } from '../../components/tooltip/tooltip'
import moment from 'moment'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomImage } from '../../components/custom-image/custom-image'
import { colors } from '@theme'

export interface LobbyWinners {}

const ITEM_HEIGHT = 274

const ScreenId = 'LobbyWinners'

export const LobbyWinners: React.FunctionComponent<LobbyWinners> = observer(() => {
  const store = useStores()
  const scrollViewRef = React.useRef(null)
  const [refreshing, setRefreshing] = useState(false)
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const {
    fetchHeader,
    winnersList,
    fetchUserDetails,
    totalRecords,
  } = store.WinnersStore
  const authDetails = store.AuthDetails
  const navigation = useNavigation()
  const ref = useRef({ offset: 0 }).current
  const refer = useRef(false)

  const fetch = async (ScreenID, offset = 0, limit = 10) => {
    await fetchHeader(ScreenID, offset, limit)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetch(ScreenId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      if (store.NavigationState.currentRouteName !== 'Winners') {
        scrollViewRef?.current && scrollViewRef.current.scrollToIndex({ index: 0 })
      }
    })
    return unsubscribe
  }, [navigation])

  const onRefresh = async () => {
    if (refreshing || isScrollLoading || isLoading) return
    ref.offset = 0
    setRefreshing(true)
    await fetch(ScreenId)
    setRefreshing(false)
  }

  const renderFooterListComponent = () => {
    return (
      isScrollLoading
        ? <View style={styles.FooterLoader}>
          <ActivityIndicator size='large' />
        </View> : null
    )
  }

  const onEndReached = async () => {
    if (refreshing || isScrollLoading || isLoading) return
    if (totalRecords > winnersList.length) {
      ref.offset = ref.offset + 1
      setIsScrollLoading(true)
      await fetch(ScreenId, ref.offset)
      setIsScrollLoading(false)
    }
  }

  const renderPopover = () => (
    <Text style={styles.TooltipText}>A Deal was successfully made between the players on the final table</Text>
  )

  const tourneyWinners = useCallback(({ item, index }) => {
    return (
      <CardView style={styles.Margin}>
        <View>
          <View style={styles.TourneyDetailContainer}>
            <Text style={styles.TourneyName} ellipsizeMode={'tail'} numberOfLines={1}>{item.tournamentName}</Text>
            <Text style={styles.TourneyDate}>{moment(item.date).format('Do MMM')}</Text>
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
                    <View style={styles.RankContainer}>
                      <Text style={styles.Rank}>
                          Rank #{item.rank}
                      </Text>

                      <View style={styles.DealDoneContainer} >
                        <Tooltip
                          closeOnlyOnBackdropPress={true}
                          skipAndroidStatusBar={true}
                          pointerColor={colors.palette.white}
                          containerStyle={styles.TooltipContainer}
                          backgroundColor={colors.palette.white}
                          overlayColor={colors.palette.transparent}
                          popover={renderPopover()}
                          height={63}
                          width={139}
                        >
                          {item.dealDone && <CustomImage source={images['image_deal_icon']} height={16} width={16} />}
                        </Tooltip>
                      </View>
                    </View>
                    <View style={styles.PH}>

                      <Text style={styles.UserName} numberOfLines={1} ellipsizeMode={'tail'}>
                        {item.userName}
                      </Text>
                      <View>
                        <IconAvatar icon={'avatar-' + item.image} style={styles.Avatar} />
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
          Recent Big Tournament Winners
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

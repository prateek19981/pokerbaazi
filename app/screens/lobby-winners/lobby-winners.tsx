import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomShimmerPlaceholder,
  HeaderAddCashButton,
  IconAvatar,
  LoadProgress,
  ScreenHeader,
  Tooltip,
} from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from '../lobby-winners/lobby-winners.styles'
import { config } from '@config'

export interface LobbyWinnersInterface {}

const ITEM_HEIGHT = 274

const ScreenId = 'LobbyWinners'

export const LobbyWinners: React.FunctionComponent<LobbyWinnersInterface> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const flatListRef = React.useRef(null)
  const [refreshing, setRefreshing] = useState(false)
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { winnersList, totalRecords } = store.WinnersStore

  const authDetails = store.AuthStore
  const navigation = useNavigation()
  const ref = useRef({ offset: 0 }).current

  const fetch = async (screenId, offset = 0, limit = 10) => {
    await store.WinnersStore.fetchWinners(offset, limit)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetch(ScreenId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    return navigation.addListener('tabPress' as any, () => {
      if (winnersList?.length && store.NavigationState.currentRouteName !== 'Winners') {
        flatListRef?.current && flatListRef.current.scrollToIndex({ index: 0 })
      }
    })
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

  const tourneyWinners = useCallback(({ item }) => {
    return (
      <CardView style={[styles.Margin, styles.CardViewContainer]}>
        <View>
          <View style={styles.TourneyDetailContainer}>
            <Text style={styles.TourneyName} ellipsizeMode={'tail'} numberOfLines={1}>{item.tournamentName}</Text>
            <Text style={styles.TourneyDate}>{formatDate(item.date, DATE_FORMAT.Do_MMM)}</Text>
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
                    onPress={() => {
                      if (Device.isFull) {
                        navigation.navigate('DrawerMyCareer', {
                          userId: item.winnerId,
                          userName: item.userName,
                        })
                      } else {
                        store.AppBannersStore.showBanner(true)
                      }
                    }}
                  >
                    <View style={styles.RankContainer}>
                      <Text style={styles.Rank}>
                          Rank #{item.rank}
                      </Text>

                      <View style={styles.DealDoneContainer} >
                        <Tooltip
                          closeOnlyOnBackdropPress={true}
                          skipAndroidStatusBar={true}
                          containerStyle={styles.TooltipContainer}
                          backgroundColor={colors.toolTipContainerBackgroundColor}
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
  }, [isDark])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const LoadingView = () => {
    return config.ENABLE_SHIMMER_PLACEHOLDER
      ? <CustomShimmerPlaceholder count={3} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
      : <LoadProgress visible={true} />
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={Device.isFull ? 'Winners' : ''}
        titleColor={colors.headerTitleColor}
        avatarImage={authDetails.avatarImage}
        containerStyle={Device.isFull ? styles.HeaderContainer : styles.HeaderContainerFree}
        rightComponent={Device.isFull ? <HeaderAddCashButton/> : <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />}
        centerComponent={Device.isFull ? null : <></>}
      />
      <View style={styles.FF}>
        <Text style={styles.HeadingText}>
          Recent Big Tournament Winners
        </Text>
        {isLoading ? (<LoadingView />)
          : (
            <FlatList
              data={winnersList}
              ref={flatListRef}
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

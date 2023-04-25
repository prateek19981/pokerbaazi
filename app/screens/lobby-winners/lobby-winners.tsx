import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, ScrollView, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomPressable, CustomShimmerPlaceholder, CustomText, HeaderAddCashButton, IconAvatar, LoadProgress, ScreenHeader, Tooltip } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, getAvatarIcon, images } from '@utils'
import { useTheme } from '@theme'
import { config } from '@config'

import { makeStyles } from '../lobby-winners/lobby-winners.styles'

export interface LobbyWinnersInterface {}

const ITEM_HEIGHT = 274

const getItemLayout = (data, index) => {
  return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
}

export const LobbyWinners: React.FunctionComponent<LobbyWinnersInterface> = observer(() => {

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { winnersList, totalRecords } = store.WinnersStore
  const { avatarImage } = store.AuthStore
  const { specialSeriesEnabled } = store.AppStaticConfigStore.specialSeriesConfig

  const flatListRef = useRef(null)

  const [refreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isLoading, setLoading] = useState(true)

  const fetchWinnersList = async (isRefreshing = false, isLoadingMore = false) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMore ? setLoadingMore : setLoading
    setLoader(true)
    await store.WinnersStore.fetchWinners(isLoadingMore)
    setLoader(false)
  }

  useFocusEffect(useCallback(() => {
    return () => winnersList?.length && flatListRef.current?.scrollToIndex({ index: 0 })
  }, [winnersList]))

  const onScrollToIndexFailed = () => {
    setTimeout(() => flatListRef.current?.scrollToIndex({ index: 0 }), 500)
  }
  const onRefresh = useRef(() => {
    fetchWinnersList(true, false)
  }).current

  const onEndReached = useCallback(() => {

    if (isLoading || refreshing || isLoadingMore || totalRecords <= winnersList) return

    fetchWinnersList(true, true)

  }, [isLoading, refreshing, isLoadingMore, winnersList, totalRecords])

  const onWinnerPress = useRef((winner) => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', {
        userId: winner.winnerId,
        userName: winner.userName,
      })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }).current

  useEffect(() => {
    fetchWinnersList(false, false)
  }, [])

  const renderPopover = useCallback(() => (
    <CustomText style={styles.TooltipText}>A Deal was successfully made between the players on the final table</CustomText>
  ), [isDark])

  const renderItem = useCallback(({ item }) => {
    return (
      <View style={styles.CardViewContainer}>
        <View style={styles.TourneyDetailContainer}>
          <CustomText style={styles.TourneyName} ellipsizeMode={'tail'} numberOfLines={1}>{item.tournamentName}</CustomText>
          <CustomText style={styles.TourneyDate}>{formatDate(item.date, DATE_FORMAT.Do_MMM)}</CustomText>
        </View>

        <View style={styles.BreakLine} />
        <View style={styles.TourneyAmountContainer}>
          <CustomImage style={styles.TotalPrize} source={images.image_tourney_cup} />
          <CustomText style={styles.TourneyAmount}>{'\u20B9'}{convertNumberToCommasKLC(item.prize, true, false)}</CustomText>
        </View>
          <ScrollView horizontal={true}
            style={styles.InnerCardContainer}
            showsHorizontalScrollIndicator={false}>
            {item.winners.map((item, i) => {
              return (
                <CustomPressable key={i} animated={true} style={styles.InnerCard} onPress={() => onWinnerPress(item)}>
                  <View style={styles.RankContainer}>
                    <CustomText style={styles.Rank}>Rank #{item.rank}</CustomText>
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

                    <CustomText style={styles.UserName} numberOfLines={1} ellipsizeMode={'tail'}>
                      {item.userName}
                    </CustomText>
                    <View>
                      <IconAvatar icon={getAvatarIcon(item.image, store)} style={styles.Avatar} />
                    </View>
                  </View>

                  <View style={styles.InnerCardBottom}>
                    <CustomText style={styles.WinningAmount}>
                        Won {'\u20B9'}{convertNumberToCommasKLC(item.amount, true, false)}
                    </CustomText>
                  </View>

                </CustomPressable>
              )
            },
            )}
          </ScrollView>
      </View>
    )
  }, [isDark])

  const ListFooterComponent = useCallback(() => {
    return (
      <View style={styles.FooterContainer}>
        {isLoadingMore ? <ActivityIndicator size='large' /> : null}
      </View>
    )
  }, [isLoadingMore, isDark])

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
        avatarImage={specialSeriesEnabled ? '' : avatarImage}
        containerStyle={Device.isFull ? styles.HeaderContainer : styles.HeaderContainerFree}
        rightComponent={Device.isFull ? <HeaderAddCashButton/> : <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />}
        centerComponent={Device.isFull ? null : <></>}
        onBackButtonPress={specialSeriesEnabled ? navigation.goBack : () => null}
      />
      {
        isLoading
          ? <LoadingView />
          : (
            <>
              <CustomText style={styles.HeadingText}>Recent Big Tournament Winners</CustomText>
              <FlatList
                data={winnersList}
                ref={flatListRef}
                getItemLayout={getItemLayout}
                renderItem={renderItem}
                keyExtractor={(item, index) => String(index)}
                onRefresh={onRefresh}
                refreshing={refreshing}
                ListFooterComponent={ListFooterComponent}
                onEndReached={onEndReached}
                onEndReachedThreshold={0.7}
                showsVerticalScrollIndicator={false}
                onScrollToIndexFailed={onScrollToIndexFailed}
              />
            </>
            )
        }
    </View>
  )
})

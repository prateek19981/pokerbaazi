import React, { useCallback, useRef, useState } from 'react'
import { FlatList, RefreshControl, View, InteractionManager } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { OverallStats } from './components/overall-stats'
import { config } from '@config'
import { BONUS_STATUS, GAME_LIST_TYPE } from '@constants'

import { LedgerItem } from './components/ledger-item/ledger-item'
import { LedgerHeader } from './components/bonus-ledger-header/bonus-ledger-header'
import { styles } from './ftd-bonus-details-styles'
import { getImage } from '@assets'

interface FTDBonusScreenProps {
  route: any
}

export const FTDBonusDetails: React.FunctionComponent<FTDBonusScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const stores = useStores()

  const { goBackRoute, goBackRouteParams } = props.route.params || {}

  const { isLoading, bonusLedger, ftdBonusDetails } = stores.FTDBonusStore
  const { list = [], totalRecords } = bonusLedger
  const { eligibleBonus, unlockedBonus, expiredBonus } = ftdBonusDetails

  const [isRefreshing, setRefreshing] = useState(false)

  let bonusStatus = BONUS_STATUS.LOCKED
  if (unlockedBonus === eligibleBonus && unlockedBonus > 0) {
    bonusStatus = BONUS_STATUS.BONUS_CLAIMED
  } else if (expiredBonus) {
    bonusStatus = BONUS_STATUS.CODE_EXPIRED
  }

  const tempData = [{ type: 'ftdOverallStats' }]
  if (!list?.length) {
    tempData.push({ type: 'ledgerHeaderEmpty' }, { type: 'emptyLedger' })
  } else {
    tempData.push({ type: 'ledgerHeader' }, ...list)
  }

  useFocusEffect(
    useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        stores.FTDBonusStore.getBonusOverview()
        stores.FTDBonusStore.getBonusLedger(0)
      })
      return () => task.cancel()
    }, []),
  )

  const statsButtonMap = {
    locked: {
      title: 'Play Now To Release Bonus',
      status: 'locked',
      navigateTo: '',
    },
    codeExpired: {
      title: 'Code Expired. Keep Playing',
      status: 'codeExpired',
      navigateTo: '',
    },
    bonusClaimed: {
      title: 'Full Bonus Claimed! Keep Playing',
      status: 'bonusClaimed',
      navigateTo: '',
    },
  }

  const handleEmptyLedgerButtonPress = useRef(() =>
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'FTDBonusDetails' }),
  ).current

  const EmptyListItem = () => {
    return (
      <GenericErrorLottie
        containerStyle={styles.LottieContainerStyle}
        isLottie={true}
        lottieSource={require('../drawer-leaderboard/leaderboard-user-stats/assets/empty-list.json')}
        detail={'No released bonus! to show. Play hands on cash tables to release bonus.'}
        actionText={'Play On Cash Tables Now'}
        onPress={handleEmptyLedgerButtonPress}
      />
    )
  }

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'ftdOverallStats':
        return <OverallStats ftdBonusDetails={ftdBonusDetails} title={statsButtonMap[bonusStatus].title} />
      case 'ledgerHeaderEmpty':
        return <LedgerHeader withColumnHeader={false} />
      case 'ledgerHeader':
        return <LedgerHeader withColumnHeader={true} />
      case 'emptyLedger':
        return <EmptyListItem />
      default:
        return <LedgerItem data={item} />
    }
  }

  const loadMoreBonusLedgerDetails = () => {
    if (totalRecords && list?.length < totalRecords) {
      stores.FTDBonusStore.getBonusLedger(1)
    }
  }

  const onRefresh = useRef(async () => {
    await setRefreshing(true)
    await stores.FTDBonusStore.getBonusOverview()
    await stores.FTDBonusStore.getBonusLedger(0)
    setRefreshing(false)
  }).current

  const onPress = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: config.FTD_BONUS_DETAILS,
      showHeader: true,
      title: 'Welcome Bonus',
    })
  }).current

  const onBackButtonPress = useRef(() => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }).current

  const footerStyles = list?.length ? { height: list.length <= 6 ? 300 - (list.length * 50) : 50 } : {}
  return (
    <CustomImageBackground style={styles.BgContainer} source={images.image_leaderboard_stats_background}>
      <ScreenHeader
        title={'Bonus release info'}
        onBackButtonPress={onBackButtonPress}
        rightComponent={
          <CustomTouchableOpacity onPress={onPress} style={styles.ScreenHeader}>
            <CustomImage style={styles.HeaderRightImage} source={getImage('image_info')} />
          </CustomTouchableOpacity>
        }
      />
      {isLoading && !isRefreshing ? (
        <LoadProgress containerStyle={styles.LoadingContainer}/>
      ) : (
        <FlatList
          keyExtractor={(_, index) => `bonus-ledger-item-${index}`}
          stickyHeaderIndices={[1]}
          removeClippedSubviews={false}
          data={tempData}
          refreshing={isRefreshing}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} />
          }
          renderItem={renderItem}
          onEndReached={loadMoreBonusLedgerDetails}
          ListFooterComponent={
            list?.length ? (
              <View style={[styles.ListFooter, footerStyles]} />
            ) : null
          }
        />
      )}
    </CustomImageBackground>
  )
})

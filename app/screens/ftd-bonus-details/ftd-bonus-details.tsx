import React, { useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, View, TouchableOpacity } from 'react-native'

import {
  CustomImage,
  CustomImageBackground,
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { getExpiryStatus, images } from '@utils'

import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { LedgerHeader } from './components/bonus-ledger-header/bonus-ledger-header'
import { LedgerItem } from './components/ledger-item/ledger-item'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { styles } from './styles'
import { BONUS_STATUS, BonusOverviewType } from './models'
import { OverallStats } from './overall-stats'
import { config } from '@config'
import { GAME_LIST_TYPE } from '@constants'


type FTDBonusScreenProps = {}

export const FTDBonusDetails : React.FunctionComponent<FTDBonusScreenProps> = observer(() => {

  const navigation = useNavigation()
  const stores = useStores()
  const { isLoading, bonusLedger, ftdBonusDetails, getBonusOverview, getBonusLedger } = stores.FTDBonusStore
  const {list = [], totalRecords} = bonusLedger

  const [isRefreshing, setRefreshing] = useState(false)
  const [bonusStatus, setBonusStatus] = useState(BONUS_STATUS.LOCKED)

  useEffect(() => {
    getBonusOverview()
    getBonusLedger()
  }, [])

  const tempData = [{type: 'ftdOverallStats'}]
  if(!bonusLedger?.list?.length){
    tempData.push({type: 'emptyLedger'})
  }
  else{
    tempData.push({type: 'ledgerHeader'}, ...list)
  }

  useEffect(() => {
    if (ftdBonusDetails) {
      setBonusStatusData(ftdBonusDetails)
    }
  }, [ftdBonusDetails])

  const setBonusStatusData = (overviewData: BonusOverviewType) => {
    const { eligibleBonus, expiringOn, unlockedBonus } = overviewData
    if (unlockedBonus === eligibleBonus) {
      setBonusStatus(BONUS_STATUS.BONUS_CLAIMED)
    }
    if (getExpiryStatus(expiringOn)) {
      setBonusStatus(BONUS_STATUS.CODE_EXPIRED)
    }
  }

  const statsButtonMap = {
    locked: {
      title: 'Play Now To Unlock Bonus',
      status: 'locked',
      navigateTo: ''
    },
    codeExpired: {
      title: 'Code Expired. Keep Playing',
      status: 'codeExpired',
      navigateTo: ''
    },
    bonusClaimed: {
      title: 'Full Bonus Claimed! Keep Playing',
      status: 'bonusClaimed',
      navigateTo: ''
    }
  }

  const handleEmptyLedgerButtonPress = useRef(() => navigation.navigate('HomeCashGames', {gameListType: GAME_LIST_TYPE.CASH_GAME})).current


  const EmptyListItem = () => {

    return (
      <GenericErrorLottie
        containerStyle={styles.LottieContainerStyle}
        isLottie={true}
        lottieSource={require('../drawer-leaderboard/leaderboard-user-stats/assets/empty-list.json')}
        detail={'No unlocked bonus to show. Play hands on cash tables to unlock bonus.'}
        actionText={'Play On Cash Tables Now'}
        onPress={handleEmptyLedgerButtonPress}
      />
    )
  }

  const renderItem = ({ item }) => {
    switch (item.type) {
      case "ftdOverallStats" : return <OverallStats ftdBonusDetails={ftdBonusDetails} title={statsButtonMap[bonusStatus].title}  />
      case "ledgerHeader": return <LedgerHeader />
      case "emptyLedger": return <EmptyListItem />
      default: return <LedgerItem data={item} />
    }
  }

  const loadMoreBonusLedgerDetails = () => {
    if (totalRecords && (list?.length < totalRecords)) {
      getBonusLedger(1)
    }
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getBonusOverview()
    await getBonusLedger()
    setRefreshing(false)
  }).current

  const onPress = useRef(() => {
    navigation.navigate('BrowserView', {
      uri: config.FTD_BONUS_DETAILS,
      showHeader: false
    })
  }).current

  return (
    <CustomImageBackground
      style={styles.BgContainer}
      source={images.image_leaderboard_stats_background}
    >
      <ScreenHeader
        title={'Bonus release info'}
        rightComponent={<TouchableOpacity onPress={onPress}
          style={styles.ScreenHeader}
        >
        <CustomImage
          style={styles.HeaderRightImage}
          source={images['image_info']}
        />
      </TouchableOpacity>} />
      {
        isLoading ?
          <View style={styles.LoadingContainer}><LoadProgress /></View>
          :
          <FlatList
            keyExtractor={(_, index) => `ledger-item-${index}`}
            stickyHeaderIndices={[1]}
            removeClippedSubviews={false}
            data={tempData}
            refreshing={isRefreshing}
            refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white}/>}
            renderItem={renderItem}
            onEndReached={loadMoreBonusLedgerDetails}
            onRefresh={onRefresh}
            ListFooterComponent={list?.length ? <View style={styles.ListFooter}/> : null}
          />
      }
    </CustomImageBackground>
  )
})

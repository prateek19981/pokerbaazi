import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomScrollView, CustomText, ScreenHeader, TwoLineHeader } from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { GAME_TILES, LeaderboardGameType, leaderboardGameTypes } from '@constants'
import { useStores } from '@models'

import { CashLeaderboardHomeProps } from '../types'
import { LeaderboardCarousel } from '../components/leaderboard-carousel/leaderboard-carousel'
import { GameTile } from '../components/game-tile/game-tile'
import { HomeScreenFaq } from '../../lobby-home/components'
import { FloatingRedirection } from '../../drawer-leaderboard/leaderboard-components'

import { styles } from './cash-leaderboards-home.styles'

export const CashLeaderboardsHome: React.FC<CashLeaderboardHomeProps> = observer((props: CashLeaderboardHomeProps) => {
  const store = useStores()
  const [loading, setLoading] = useState(true)
  const navigation = useNavigation()
  const { goBackRoute, goBackRouteParams } = props?.route?.params || {}

  const { userEarningDetails, setSelectedGameFilter, activePromotionIndex } = store.LeaderboardStore
  const { leaderboardConfig } = store.AppStaticConfigStore
  const totalEarnings = userEarningDetails.totalEarnings ?? 0

  const getLeaderboardWinningDetails = async () => {
    setLoading(true)
    await Promise.all([
      store.LeaderboardStore.getLeaderboardWinningLedger(0),
      store.LeaderboardStore.getUserLeaderboardEarningsDetails(),
      store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard, false),
      store.LeaderboardStore.fetchMyLeaderboards(),
    ])
    setLoading(false)
  }

  useEffect(() => {
    getLeaderboardWinningDetails()
  }, [])

  const onPress = useRef((id: GAME_TILES) => {
    switch (id) {
      case GAME_TILES.LEADERBOARDS:
        navigation.navigate('MyLeaderboards')
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: 'my_leaderboards' }, true)
        break
      case GAME_TILES.TEXAS:
        setSelectedGameFilter('texas')
        navigation.navigate('LeaderboardGameDashboard', { gameType: 'texas' })
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: 'holdem' }, true)
        break
      case GAME_TILES.PLO:
        setSelectedGameFilter('plo')
        navigation.navigate('LeaderboardGameDashboard', { gameType: 'plo' })
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: 'plo' }, true)
        break
    }
  }).current

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  return (
    <>
      <View style={styles.MainContainer}>
        <ScreenHeader title="Leaderboards" onBackButtonPress={onBackButtonPress} />
        <CustomScrollView contentContainerStyle={styles.Container}>
          <TwoLineHeader title="Cash Game" subtitle="Leaderboards" containerStyle={styles.headerContainer} />
          <LeaderboardCarousel isLoading={loading} />
          {leaderboardGameTypes?.map(({ id, title, subtitle, imgKeyName, primaryColor, secondaryColor }) => (
            <GameTile
              key={id}
              id={id}
              title={title}
              subtitle={subtitle}
              image={images[imgKeyName]}
              winnings={totalEarnings}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              isLoading={loading}
              onPress={() => onPress(id)}
              isAnyLeaderboardActive={activePromotionIndex !== -1}
            />
          ))}
          <CustomText style={styles.FaqTitle}>FAQS</CustomText>
          <View style={styles.FaqContainer}>
            <HomeScreenFaq faqConfig={leaderboardConfig} faqEventName={TRACK_EVENTS.LEADERBOARD_FAQ_CLICKED} />
          </View>
        </CustomScrollView>
      </View>
      <FloatingRedirection type={'cash'} animated={true} navigationType={'cash'} />
    </>
  )
})

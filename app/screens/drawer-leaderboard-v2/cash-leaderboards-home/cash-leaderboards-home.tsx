import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { styles } from './cash-leaderboards-home.styles'
import { CustomText, ScreenHeader, TwoLineHeader } from '@components'
import { CashLeaderboardHomeProps } from '../types'
import { LeaderboardCarousel } from '../components/leaderboard-carousel/leaderboard-carousel'
import { useStores } from '@models'
import { GAME_TILES, LeaderboardGameType, leaderboardGameTypes } from '@constants'
import { GameTile } from '../components/game-tile/game-tile'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { HomeScreenFaq } from '../../lobby-home/components'
import { FloatingRedirection } from '../../drawer-leaderboard/leaderboard-components'

export const CashLeaderboardsHome: React.FC<CashLeaderboardHomeProps> = observer((props: ObjectType) => {
  const store = useStores()
  const [loading, setLoading] = useState(false)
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

  const onPress = useRef((id) => {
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
        <ScrollView contentContainerStyle={styles.Container}>
          <TwoLineHeader title="Cash Game" subtitle="Leaderboards" containerStyle={styles.headerContainer} />
          <LeaderboardCarousel isLoading={loading} />
          {leaderboardGameTypes?.map(({ id, title, subtitle, img, primaryColor, secondaryColor }) => (
            <GameTile
              key={id}
              id={id}
              title={title}
              subtitle={subtitle}
              image={img}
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
        </ScrollView>
      </View>
      <FloatingRedirection type={'cash'} animated={true} />
    </>
  )
})

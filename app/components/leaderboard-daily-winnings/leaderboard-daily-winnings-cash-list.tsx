import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { config } from '@config'

import { CardView } from '../card-view'

import { styles } from './leaderboard-daily-winnings-cash-list.styles'
import SectionRedirection from '../common-assets/section-redirection.svg'

type DailyWinningsProps = {
  leaderboardType: 'LEADERBOARD_WINNINGS' | 'LEADERBOARD_VIEW_ALL' | 'LEADERBOARD_WHAT'
}

const leaderboardInfo = {
  LEADERBOARD_WINNINGS: {
    key: 'LEADERBOARD_WINNINGS',
    subTitle: 'Click here and view all winnings',
    navigateTo: 'LeaderboardUserStats',
    navigationParams: {},
    imageSource: images.image_leaderboard_background_purple,
  },
  LEADERBOARD_VIEW_ALL: {
    key: 'LEADERBOARD_VIEW_ALL',
    subTitle: 'View All Leaderboards',
    navigateTo: 'Leaderboards',
    navigationParams: {},
    imageSource: images.image_leaderboard_background_green,
  },
  LEADERBOARD_WHAT: {
    key: 'LEADERBOARD_WHAT',
    subTitle: 'What Are Leaderboards ?',
    navigateTo: 'BrowserView',
    navigationParams: {
      uri: config.LEADERBOARD_DETAILS,
      title: 'What are LBs?',
      showHeader: true
    },
    imageSource: images.image_leaderboard_background_blue,
  },
}

const TitleContainer = (props:any) => {
  const { leaderboardType, dailyLbWinnings } = props
  if (leaderboardType === 'LEADERBOARD_WINNINGS') {
    return (
      <View style={styles.WinningTitleContainer}>
        <Text style={styles.TitleText}>{dailyLbWinnings ? `Today's Leaderboard Winnings` : `Lifetime Leaderboard Winnings`}</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.WinningSubTitleText}>{leaderboardInfo[leaderboardType].subTitle}</Text>
          <SectionRedirection fill={colors.palette.white} width={20}/>
        </View>
      </View>
    )
  } else if (leaderboardType === 'LEADERBOARD_VIEW_ALL') {
    return (
      <View style={styles.WinningSingleTitleContainer}>
        <Text style={styles.SingleTitleText}>{leaderboardInfo[leaderboardType].subTitle}</Text>
        <SectionRedirection style={{ marginLeft: 8 }} fill={colors.palette.white} width={20}/>
      </View>
    )
  } else if (leaderboardType === 'LEADERBOARD_WHAT') {
    return (
      <View style={styles.WinningSingleTitleContainer}>
        <Text style={styles.SingleTitleText}>{leaderboardInfo[leaderboardType].subTitle}</Text>
        <SectionRedirection style={{ marginLeft: 8 }} fill={colors.palette.white} width={20}/>
      </View>
    )
  }
  return null
}

export const LeaderboardDailyWinningsCashList = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { leaderboardType } = props

  const { dailyLbWinnings, lifetimeLbWinnings } = store.UserStore

  const onContainerPress = () => {
    trackCustomEventFirebase(TRACK_EVENTS.LEADERBOARD_TILE_CLICKED, store.AuthStore,
      {
        leaderboardType: leaderboardInfo[leaderboardType].key || "",
        screenName: store.NavigationState.currentRouteName
      }
    )
    navigation.navigate(leaderboardInfo[leaderboardType].navigateTo, leaderboardInfo[leaderboardType].navigationParams)
  }

  const WinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <Image resizeMode={'contain'} source={images.image_leaderboard_daily_winnings_banner} style={styles.WinningHeaderIcon} />
      <TitleContainer leaderboardType={leaderboardType} dailyLbWinnings={dailyLbWinnings} />
      <View style={styles.DailyEarningsContainer}>
        <Image source={images.image_money} style={styles.DailyEarningsIcon} />
        <Text style={styles.DailyEarningsText}>{`₹${convertNumberToCommasKLC(dailyLbWinnings || lifetimeLbWinnings)}`}</Text>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
        <ImageBackground
          source={leaderboardInfo[leaderboardType].imageSource}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyleCash}
        >
          <WinningView />
        </ImageBackground>
    </CardView>
  )
})

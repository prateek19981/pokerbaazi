import React from 'react'
import { Image, ImageBackground, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { config } from '@config'

import { CustomPressable, CustomText } from '../custom-native-components'

import SectionRedirection from '../common-assets/section-redirection.svg'

import { styles } from './leaderboard-daily-winnings-cash-list.styles'
import { LEADERBOARD_TABS } from '@constants'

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
    navigateTo: 'CashLeaderboards',
    navigationParams: { listType: LEADERBOARD_TABS.cashGames.name },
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
        <CustomText style={styles.TitleText}>
          Leaderboard Winnings
          <CustomText style={styles.TitleTextSub}>{dailyLbWinnings ? ` (Today)` : ` (Lifetime)`}</CustomText>
        </CustomText>
        <View style={styles.RedirectionContainer}>
          <CustomText style={styles.WinningSubTitleText}>{leaderboardInfo[leaderboardType].subTitle}</CustomText>
          <SectionRedirection fill={colors.palette.white} width={12}/>
        </View>
      </View>
    )
  } else if (leaderboardType === 'LEADERBOARD_VIEW_ALL') {
    return (
      <View style={styles.WinningSingleTitleContainer}>
        <CustomText style={styles.SingleTitleText}>{leaderboardInfo[leaderboardType].subTitle}</CustomText>
        <SectionRedirection style={styles.RedirectionStyle} fill={colors.palette.white} width={20}/>
      </View>
    )
  } else if (leaderboardType === 'LEADERBOARD_WHAT') {
    return (
      <View style={styles.WinningSingleTitleContainer}>
        <CustomText style={styles.SingleTitleText}>{leaderboardInfo[leaderboardType].subTitle}</CustomText>
        <SectionRedirection style={styles.RedirectionStyle} fill={colors.palette.white} width={20}/>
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
        <CustomText style={styles.DailyEarningsText}>{`₹${convertNumberToCommasKLC(dailyLbWinnings || lifetimeLbWinnings)}`}</CustomText>
      </View>
    </View>
  )

  return (
    <CustomPressable pressInScale={0.97} style={styles.Container} onPress={onContainerPress} animated={true} cardView={false}>
        <ImageBackground
          source={leaderboardInfo[leaderboardType].imageSource}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyleCash}
        >
          <WinningView />
        </ImageBackground>
    </CustomPressable>
  )
})

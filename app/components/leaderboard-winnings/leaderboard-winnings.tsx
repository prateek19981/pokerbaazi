import React from 'react'
import { View, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, DATE_FORMAT, getCountDownTime, getFormattedDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE, LEADERBOARD_TABS } from '@constants'
import { config } from '@config'

import { CardView } from '../card-view'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './leaderboard-winnings.styles'
import { CustomGradient } from '../custom-gradient'
import { GradientText } from '../gradient-text'

type DailyWinningsProps = {
  type: 'home' | 'leaderboard'
}

const FooterConfig = {
  rightButton: {
    title: 'What are LBs?',
    navigateTo: 'CashLeaderboards',
    navigationParams: {
      listType: LEADERBOARD_TABS.cashGames.name
    }
  },
  leftButton: {
    navigateTo: 'CashierCoinsEnquiry',
    navigationParams: {
      uri: config.LEADERBOARD_COIN_MSITE,
      showHeader: false,
    },
  },
}

const ArrowIcon = () => <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />

const BannerFooter = () => {
  const navigation = useNavigation()
  const store = useStores()

  const onLeftActionPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { tab: 'coins' }, true)
    navigation.navigate(FooterConfig.leftButton.navigateTo, FooterConfig.leftButton.navigationParams)
  }

  const onRightActionPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { tab: 'leaderboards' }, true)
    navigation.navigate(FooterConfig.rightButton.navigateTo, FooterConfig.rightButton.navigationParams)
  }

  return (
    <View style={styles.TileFooter}>
      <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Coins</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>

      <View style={styles.Divider} />
      <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Leaderboards</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>
    </View>
  )
}

const getCountDown = (startTime, endTime) => {
  const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
  const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
  return countDownTime
}

// const currentLBWinnings = {
//   "leaderboardId": 36623,
//   "leaderboardGroupId": 1253,
//   "paidPlaces": 90,
//   "lbEndTime": "2023-03-23 18:00:00",
//   "topPrize": "1600",
//   "rank": 91,
//   "coins": 0.4,
//   "winning": "1600"
// }

export const LeaderboardWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { currentLBWinnings } = store.UserStore

  const onContainerPress = () => {
    const userInPaidPlaces = currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces
    const type = !currentLBWinnings?.rank ? 'no_rank' : userInPaidPlaces ? 'rank_in_paidplaces' : 'rank_outside_paidplaces'
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { paid_places: type }, true)

    if (!currentLBWinnings?.rank) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    } else if (currentLBWinnings?.rank && currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces) {
      navigation.navigate('MyLeaderboards', { screen: 'current' })
    } else if (currentLBWinnings?.rank && currentLBWinnings?.rank > currentLBWinnings?.paidPlaces) {
      navigation.navigate('MyLeaderboards', { screen: 'current' })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
  }

  const getData = () => {
    const { lbEndTime } = currentLBWinnings || {}
    const countDownTime = getCountDownTime(lbEndTime)
    return { ...currentLBWinnings, countDownTime }
  }

  const NoWinningView = () => (
    <CustomGradient colors={[colors.palette.grey25A, colors.palette.greyC37]} style={styles.NoWinningContainer}>
      <Image source={images.image_green_cash} style={styles.NoWinningHeaderIcon} />
      <View style={styles.NoWinningTitleContainer}>
        <CustomText style={styles.TitleText}>Play More, Rank Higher, Earn Bigger</CustomText>
        <CustomText style={styles.NoWinningSubTitleText}>Play cash games to win</CustomText>
      </View>
    </CustomGradient>
  )

  const NoWinningRank = () => {
    const { rank, paidPlaces, topPrize, countDownTime } = getData()
    return (
      <CustomGradient
        colors={[colors.palette.grey33, colors.palette.red818, colors.palette.red818]}
        style={styles.Layer2Container}
        angle={90}
        useAngle={true}
      >
        <View style={styles.TimeContainer}>
          <CustomText style={styles.SubTitleText}>
            ENDS IN: <CustomText>{countDownTime}</CustomText>
          </CustomText>
        </View>
        <View style={styles.RowContainer}>
          <View style={styles.MyCoinContainer}>
            <GradientText style={styles.RankText}>#{rank}</GradientText>
            <CustomText style={styles.SubTitleText}>My Rank</CustomText>
          </View>
          <CustomImage source={images['image_blue_arrow_right']} height={20} width={20}></CustomImage>
        </View>
        <View style={styles.RowContainer}>
          <CustomImage source={images['image_ranking_badge']} height={30} width={30} style={styles.CenterIcon}></CustomImage>
          <View style={styles.WinningContainer}>
            <GradientText style={styles.RankText}>#{paidPlaces}</GradientText>
            <CustomText style={styles.SubTitleText}>Paid Ranks</CustomText>
          </View>
        </View>
        <View style={styles.Layer2Sections}>
          <View style={styles.PrizeContainer}>
            <View style={styles.CupContainer}>
              <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
            </View>
            <View style={styles.WinningTitleContainer}>
              <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(topPrize, false, true)}</CustomText>
            </View>
          </View>
          <CustomText style={styles.SubTitleText}>TOP PRIZE</CustomText>
        </View>
      </CustomGradient>
    )
  }

  const WinningView = () => {
    const { rank, topPrize, winning, coins, countDownTime } = getData()
    // const countDownTime = getCountDownTime(lb_end_time)
    return (
      <CustomGradient colors={[colors.palette.green028, colors.palette.greenA57]} style={styles.Layer2Container} useAngle={true} angle={90}>
        <View style={styles.RankContainer}>
          <CustomText style={styles.SubTitleText}>RANK {rank}</CustomText>
        </View>

        <View style={styles.TimeContainer}>
          <CustomText style={styles.SubTitleText}>
            ENDS IN: <CustomText>{countDownTime}</CustomText>
          </CustomText>
        </View>
        <View style={styles.RowContainer}>
          <View style={styles.MyCoinContainer}>
            <CustomText style={styles.CoinText}>
              <CustomImage source={images['image_coin_stack_icon']} height={12} width={12}></CustomImage>{' '}
              {convertNumberToCommasKLC(coins, false, true)}
            </CustomText>
            <CustomText style={styles.SubTitleText}>My Coins</CustomText>
          </View>
          <CustomImage source={images['image_blue_arrow_right']} height={20} width={20}></CustomImage>
        </View>
        <View style={styles.RowContainer}>
          <CustomImage source={images['image_green_cash_notes']} height={30} width={30} style={styles.CenterIcon}></CustomImage>
          <View style={styles.WinningContainer}>
            <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(winning, false, true)}</CustomText>
            <CustomText style={styles.WinningSubTitleText}>Winnings</CustomText>
          </View>
        </View>
        <View style={styles.Layer2Sections}>
          <View style={styles.PrizeContainer}>
            <View style={styles.CupContainer}>
              <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
            </View>
            <View style={styles.WinningTitleContainer}>
              <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(topPrize, false, true)}</CustomText>
            </View>
          </View>
          <CustomText style={styles.SubTitleText}>TOP PRIZE</CustomText>
        </View>
      </CustomGradient>
    )
  }

  if (!currentLBWinnings) return null
  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
      {!currentLBWinnings?.rank ? <NoWinningView /> : null}
      {currentLBWinnings?.rank && currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces ? <WinningView /> : null}
      {currentLBWinnings?.rank && currentLBWinnings?.rank > currentLBWinnings?.paidPlaces ? <NoWinningRank /> : null}
      <BannerFooter />
    </CardView>
  )
})

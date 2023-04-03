import React from 'react'
import { View, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, DATE_FORMAT, getCountDownTime, getFormattedDate, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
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

const buttonsConfig = {
  home: {
    winButtons: {
      rightButton: {
        title: 'What are LBs?',
        navigateTo: 'BrowserView',
        navigationParams: {
          uri: config.LEADERBOARD_DETAILS,
          title: 'What are LBs?',
          showHeader: true,
        },
      },
      leftButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierCommission',
        navigationParams: {},
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'View Cash LBs',
        navigateTo: 'Leaderboards',
        navigationParams: {},
      },
      rightButton: {
        title: 'What are LBs?',
        navigateTo: 'BrowserView',
        navigationParams: {
          uri: config.LEADERBOARD_DETAILS,
          title: 'What are LBs?',
          showHeader: true,
        },
      },
    },
  },
  leaderboard: {
    winButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME },
      },
      rightButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierCommission',
        navigationParams: {},
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'Leaderboards' },
      },
      rightButton: null,
    },
  },
}

const ArrowIcon = () => <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />

const BannerFooter = ({ config }) => {
  const navigation = useNavigation()

  const onLeftActionPress = () => {
    navigation.navigate(config.leftButton.navigateTo, config.leftButton.navigationParams)
  }

  const onRightActionPress = () => {
    navigation.navigate(config.rightButton.navigateTo, config.rightButton.navigationParams)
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
//     "leaderboardId": 36623,
//     "leaderboardGroupId": 1253,
//     "paidPlaces": 90,
//     "lbEndTime": "2023-03-23 18:00:00",
//     "topPrize": "1600",
//     "rank": 80,
//     "coins": 0.4,
//     "winning": "1600"
// }

export const LeaderboardWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { type = 'home' } = props

  const { dailyLbWinnings, currentLBWinnings } = store.UserStore

  const config = buttonsConfig[type][dailyLbWinnings ? 'winButtons' : 'notWinButtons']

  const onContainerPress = () => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })

  const getData = () => {
    const { lbEndTime } = currentLBWinnings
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
    return <CustomGradient colors={[colors.palette.purple381, colors.palette.purple6E0, colors.palette.purple6E0]} style={styles.Layer2Container}>
        <View style={styles.TimeContainer}>
          <CustomText style={styles.WinningSubTitleText}>
            ENDS IN: <CustomText>{countDownTime}</CustomText>
          </CustomText>
        </View>
        <View style={styles.FlexSmall}>
          <GradientText style={styles.RankText}>
            #{rank}
          </GradientText>
          <CustomText style={styles.WinningSubTitleText}>My Rank</CustomText>
        </View>
        <View style={styles.FlexSmall}>
        <CustomImage source={images['image_blue_arrow_right']} height={20} width={20}></CustomImage>
        </View>
        <View style={styles.FlexSmall}>
          <GradientText style={styles.RankText}>
            #{paidPlaces}
          </GradientText>
          <CustomText style={styles.WinningSubTitleText}>Paid Ranks</CustomText>
        </View>
        <View style={styles.FlexSmall}>
        <CustomImage source={images['image_green_cash_notes']} height={35} width={35}></CustomImage>
        </View>
        <View style={styles.Layer2Sections}>
          <View style={styles.WinningContainer}>
            <View style={styles.CupContainer}>
              <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
            </View>
            <View style={styles.WinningTitleContainer}>
              <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(topPrize, false, true)}</CustomText>
            </View>
          </View>
          <CustomText style={styles.WinningSubTitleText}>TOP PRIZE</CustomText>
        </View>
      </CustomGradient>
  }

  const WinningView = () => {
    const { rank, topPrize, winning, coins, countDownTime } = getData()
    // const countDownTime = getCountDownTime(lb_end_time)
    return <CustomGradient colors={[colors.palette.blueDA1, colors.palette.blue0DF]} style={styles.Layer2Container}>
        <View style={styles.RankContainer}>
          <CustomText style={styles.WinningSubTitleText}>RANK-{rank}</CustomText>
        </View>

        <View style={styles.TimeContainer}>
          <CustomText style={styles.WinningSubTitleText}>
            ENDS IN: <CustomText>{countDownTime}</CustomText>
          </CustomText>
        </View>
        <View style={styles.FlexSmall}>
          <CustomText style={styles.CoinText}>
            <CustomImage source={images['image_coin_stack_icon']} height={12} width={12}></CustomImage> {convertNumberToCommasKLC(coins, false, true)}
          </CustomText>
          <CustomText style={styles.WinningSubTitleText}>My Coins</CustomText>
        </View>
        <View style={styles.FlexSmall}>
        <CustomImage source={images['image_blue_arrow_right']} height={20} width={20}></CustomImage>
        </View>
        <View style={styles.FlexSmall}>
          <CustomText style={styles.TitleText}>
            {convertNumberToCommasKLC(winning, false, true)}
          </CustomText>
          <CustomText style={styles.WinningSubTitleText}>Winnings</CustomText>
        </View>
        <View style={styles.FlexSmall}>
        <CustomImage source={images['image_gold_shield']} height={30} width={30}></CustomImage>
        </View>
        <View style={styles.Layer2Sections}>
          <View style={styles.WinningContainer}>
            <View style={styles.CupContainer}>
              <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
            </View>
            <View style={styles.WinningTitleContainer}>
              <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(topPrize, false, true)}</CustomText>
            </View>
          </View>
          <CustomText style={styles.WinningSubTitleText}>TOP PRIZE</CustomText>
        </View>
      </CustomGradient>
  }

  if (!currentLBWinnings) return null
  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
     {!currentLBWinnings?.rank ? <NoWinningView/> : null }
     {currentLBWinnings?.rank && currentLBWinnings?.rank < currentLBWinnings?.paidPlaces && <WinningView/> }
     {currentLBWinnings?.rank && currentLBWinnings?.rank > currentLBWinnings?.paidPlaces && <NoWinningRank/> }
      <BannerFooter config={config} />
    </CardView>
  )
})

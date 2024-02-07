import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE, HOME_LEADERBOARD_BANNER, LEADERBOARD_TABS } from '@constants'
import { config } from '@config'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './leaderboard-winnings.styles'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { GradientText } from '../gradient-text'
import { getMillis } from '@baazi-games/js-common-utils/src/date'
import { translate } from '@translate'

interface LeaderboardWinningsProps {
  currentLBWinnings: any
  appSessionCount: number
}

const FooterConfig = {
  rightButton: {
    title: 'What are LBs?',
    navigateTo: 'Leaderboards',
    navigationParams: {
      listType: LEADERBOARD_TABS.cashGames.name,
    },
  },
  leftButton: {
    navigateTo: 'CashierCoinsEnquiry',
    navigationParams: {
      uri: config.LEADERBOARD_COIN_MSITE,
      showHeader: false,
    },
  },
}

const hitSlop = { top: 5, bottom: 5, left: 10, right: 10 }

const ArrowIcon = () => (
  <CustomView style={styles.ArrowWrapper}>
    <Icon name={'more-arrow'} size={9} color={colors.palette.greyF2} />
  </CustomView>
)

const BannerFooter = ({ type }) => {
  const navigation = useNavigation()
  const store = useStores()

  const onLeftActionPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { tab: 'coins', paid_places: type }, true)
    navigation.navigate(FooterConfig.leftButton.navigateTo, FooterConfig.leftButton.navigationParams)
  }

  const onRightActionPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { tab: 'leaderboards', paid_places: type }, true)
    navigation.navigate(FooterConfig.rightButton.navigateTo, FooterConfig.rightButton.navigationParams)
  }

  return (
    <View style={styles.TileFooter}>
      <CustomTouchableOpacity hitSlop={hitSlop} onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Coins ?</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>

      <View style={styles.Divider} />
      <CustomTouchableOpacity hitSlop={hitSlop} onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Leaderboards ?</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>
    </View>
  )
}

export const LeaderboardWinnings: React.FC<LeaderboardWinningsProps> = ({ currentLBWinnings, appSessionCount }) => {
  const navigation = useNavigation()
  const store = useStores()
  const userInPaidPlaces = currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces
  const type = !currentLBWinnings?.rank ? 'no_rank' : userInPaidPlaces ? 'rank_in_paidplaces' : 'rank_outside_paidplaces'

  const onContainerPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { paid_places: type }, true)

    if (!currentLBWinnings?.rank) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    } else if (currentLBWinnings?.rank && currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces) {
      navigation.navigate('MyLeaderboards', { navigationFrom: HOME_LEADERBOARD_BANNER })
    } else if (currentLBWinnings?.rank && currentLBWinnings?.rank > currentLBWinnings?.paidPlaces) {
      navigation.navigate('MyLeaderboards', { navigationFrom: HOME_LEADERBOARD_BANNER })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
  }

  const getData = () => {
    const { lbEndTime } = currentLBWinnings || {}
    return { ...currentLBWinnings, countDownTime: getLeaderboardEndsIn(lbEndTime) }
  }

  const NoWinningView = () => {
    const prizePool = formatPrizePool(currentLBWinnings?.prizePool || 0)
    return (
      <CustomLinearGradient
        colors={[colors.palette.purple38, colors.palette.purpleB1]}
        useAngle={true}
        angle={135}
        style={styles.NoWinningContainer}
      >
        <CustomView style={styles.NoWinningsRightContainer}>
          <CustomImageBackground style={styles.NoWinningsTrophyBG} source={images['image_trophy_bg']}>
            <CustomImage style={styles.NoWinningsTrophy} source={images['image_lb_trophy']} />
          </CustomImageBackground>
          <CustomImage source={images['image_podium']} style={styles.Podium} />
        </CustomView>
        <CustomView style={styles.NoWinningsLeftContainer}>
          <CustomView>
            <CustomText style={styles.NoWinningTitle}>Play More,</CustomText>
            <CustomText style={styles.NoWinningTitle}>Rank Higher,</CustomText>
            <CustomText style={styles.NoWinningTitle}>Earn Bigger</CustomText>
            <CustomText style={styles.NoWinningSubTitle}>Leaderboard Prizes worth</CustomText>
            <GradientText style={styles.NoWinningAmount}>{prizePool}</GradientText>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    )
  }

  const NoWinningRank = () => {
    const { rank, paidPlaces, bottomPrize, topPrize, countDownTime } = getData()
    const isRankThreeDigit = rank > 99
    return (
      <CustomLinearGradient
        colors={[colors.palette.red5C, colors.palette.red4A]}
        useAngle={true}
        angle={135}
        style={styles.Layer2Container}
      >
        <View style={styles.NoWinningRankOuterContainer}>
          <View style={styles.NoWinningRankTimeContainer}>
            <CustomText style={styles.EndsInText}>
              ENDS IN: <CustomText style={styles.CountDownText}>{countDownTime}</CustomText>
            </CustomText>
          </View>
          <CustomImageBackground style={styles.NoWinningRankCenterContainer} source={images['image_trophy_bg']}>
            <View style={styles.RankLabel}>
              <CustomText style={styles.RankLabelText}>My Rank</CustomText>
            </View>
            <CustomImageBackground source={images['image_rank_badge']} style={styles.NoRankWinningsBadge}>
              <CustomText style={isRankThreeDigit ? styles.NoWinningRanktextThreeDigit : styles.NoWinningRankText}>{rank}</CustomText>
            </CustomImageBackground>
          </CustomImageBackground>
          <View style={styles.NoWinningRankInnerContainer}>
            <View style={styles.Layer2Sections}>
              <View style={styles.PaidPlacesWrapper}>
                <CustomText style={styles.NoWinningRank}>#{paidPlaces}</CustomText>
                <View style={styles.PrizeContainer}>
                  <View style={styles.WinningTitleContainer}>
                    <CustomText style={styles.WinningText}>
                      {translate('common.rupee')}
                      {convertNumberToCommasKLC(bottomPrize, false, true)}
                    </CustomText>
                  </View>
                  <View style={styles.WinningIconContainer}>
                    <CustomImage source={images['image_lb_money']} height={16} width={16}></CustomImage>
                  </View>
                </View>
              </View>
              <CustomText style={styles.Label}>Paid Rank</CustomText>
            </View>
            <View style={styles.RowContainer} />
            <View style={styles.Layer2Sections}>
              <View style={styles.PrizeContainer}>
                <View style={styles.NoWinningRankCupContainer}>
                  <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
                </View>
                <View style={styles.NoWinningRankTopPrizeTitleContainer}>
                  <CustomText style={styles.TitleText}>
                    {translate('common.rupee')}
                    {convertNumberToCommasKLC(topPrize, false, true)}
                  </CustomText>
                </View>
              </View>
              <CustomText style={styles.Label}>Top Prize</CustomText>
            </View>
          </View>
        </View>
        <CustomImage source={images['image_podium']} style={styles.NoWinningRankPodium} />
      </CustomLinearGradient>
    )
  }

  const WinningView = () => {
    const { rank, coins, winning, topPrize, countDownTime } = getData()
    const isRankThreeDigit = rank > 99
    return (
      <CustomLinearGradient
        colors={[colors.palette.green05, colors.palette.green43]}
        useAngle={true}
        angle={135}
        style={styles.Layer2Container}
      >
        <View style={styles.WinningRankTimeContainer}>
          <CustomText style={styles.EndsInText}>
            ENDS IN: <CustomText style={styles.CountDownText}>{countDownTime}</CustomText>
          </CustomText>
        </View>
        <View style={styles.WinningRankCenterContainer}>
          <CustomImage style={styles.WinningRankCenterContainerBG} source={images['image_trophy_bg']} />
          <View style={styles.RankLabel}>
            <CustomText style={styles.RankLabelText}>My Rank</CustomText>
          </View>
          <CustomImageBackground source={images['image_rank_badge']} style={styles.RankWinningsBadge}>
            <GradientText style={isRankThreeDigit ? styles.WinningRanktextThreeDigit : styles.WinningRankText}>{rank}</GradientText>
          </CustomImageBackground>
        </View>
        <View style={styles.WinningRankOuterContainer}>
          <View style={styles.WinningRankInnerContainer}>
            <View style={styles.Layer2Sections}>
              <View style={styles.PaidPlacesWrapper}>
                <View style={styles.CoinContainer}>
                  <CustomImage source={images['image_leaderboard_coins']} height={24} width={24}></CustomImage>
                  <CustomText style={styles.CoinsTitleText}>{convertNumberToCommasKLC(coins, false, true)}</CustomText>
                </View>
                <CustomText style={styles.Label}>My Coins</CustomText>
              </View>
            </View>
            <View style={styles.RowContainer}>
              <View style={styles.PaidPlacesWrapper}>
                <View style={styles.CoinContainer}>
                  <CustomImage source={images['image_lb_money']} height={24} width={24}></CustomImage>
                  <CustomText style={styles.CoinsTitleText}>
                    {translate('common.rupee')}
                    {convertNumberToCommasKLC(winning, false, true)}
                  </CustomText>
                </View>
                <CustomText style={styles.Label}>My Winnings</CustomText>
              </View>
            </View>
            <View style={styles.Layer2Sections}>
              <View style={styles.PrizeContainer}>
                <View style={styles.WinningRankCupContainer}>
                  <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
                </View>
                <View style={styles.WinningTopPrizeTitleContainer}>
                  <CustomText style={styles.TitleText}>
                    {translate('common.rupee')}
                    {convertNumberToCommasKLC(topPrize, false, true)}
                  </CustomText>
                </View>
              </View>
              <CustomText style={styles.Label}>Top Prize</CustomText>
            </View>
          </View>
        </View>
        <CustomImage source={images['image_podium']} style={styles.WinningRankPodium} />
      </CustomLinearGradient>
    )
  }

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.Container} onPress={onContainerPress}>
      {!currentLBWinnings?.rank && appSessionCount > 10 ? <NoWinningView /> : null}
      {currentLBWinnings?.rank && currentLBWinnings?.rank <= currentLBWinnings?.paidPlaces ? <WinningView /> : null}
      {currentLBWinnings?.rank && currentLBWinnings?.rank > currentLBWinnings?.paidPlaces ? <NoWinningRank /> : null}
      <BannerFooter type={type} />
    </TouchableOpacity>
  )
}

const getLeaderboardEndsIn = (date) => {
  const timeInMillis = getMillis(date)
  if (timeInMillis === 'Invalid date') {
    return ''
  }
  const millisRemaining = timeInMillis - Date.now()
  const seconds = millisRemaining / 1000
  if (millisRemaining > 0) {
    const d = Math.floor(seconds / (3600 * 24))
    const h = Math.floor((seconds % (3600 * 24)) / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = Math.floor(seconds % 60)

    if (d > 0) {
      return `${d} day${d > 1 ? 's' : ''}`
    }
    if (h > 0) {
      return `${h}H ${m}M`
    }
    if (m > 0) {
      return `${m}M ${s}S`
    }
    return `${s}S`
  }
  return ''
}

const formatPrizePool = (amount) => {
  return convertNumberToCommasKLC(amount, true, false, true, false).toString().replace('Cr', ' Crore').replace('L', ' Lac')
}

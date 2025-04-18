import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TRACK_EVENTS, images, formatDecimal, trackEventCleverTap, formatBlinds, getLeaderboardEndsIn, formatPrizePool } from '@utils'
import { GAME_LIST_TYPE, HOME_LEADERBOARD_BANNER } from '@constants'
import { colors } from '@theme'
import { SVGS } from '@assets'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './leaderboard-winnings.styles'

interface LeaderboardWinningsProps {
  currentLBWinnings: any
  username: string
}

export const LeaderboardWinnings = ({ username, currentLBWinnings }: LeaderboardWinningsProps) => {
  const { lbEndTime, promotionName, stakeGroup, bigBlinds, prizePool, paidPlaces, rank, coins, winning } = currentLBWinnings ?? {}

  const navigation = useNavigation()
  const store = useStores()

  const userInPaidPlaces = rank <= paidPlaces
  const type = !rank ? 'no_rank' : userInPaidPlaces ? 'rank_in_paidplaces' : 'rank_outside_paidplaces'

  const onCardPress = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_HOME_CLICKED, store.AuthStore, { paid_places: type }, true)

    if (!rank) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    } else if (rank && rank <= paidPlaces) {
      navigation.navigate('MyLeaderboards', { navigationFrom: HOME_LEADERBOARD_BANNER })
    } else if (rank && rank > paidPlaces) {
      navigation.navigate('MyLeaderboards', { navigationFrom: HOME_LEADERBOARD_BANNER })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
  }, [rank, paidPlaces])

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onCardPress}>
      <CustomView style={styles.TopInnerContainer}>
        <CustomView style={styles.TitleContainer}>
          <CustomFastText style={styles.Title}>{promotionName}</CustomFastText>
          <CustomView style={styles.ArrowContainer}>
            <Icon name="ios-arrow-forward" color={colors.palette.grey845} />
          </CustomView>
        </CustomView>
        <CustomView style={styles.InnerContainer}>
          <CustomView style={styles.TopContainer}>
            <CustomView style={styles.FlexRow}>
              <SVGS.CoinPlain />
              <CustomFastText style={styles.StakesText} numberOfLines={1}>{stakeGroup} {bigBlinds ? `(${formatBlinds(bigBlinds)})` : ''}</CustomFastText>
            </CustomView>
            <CustomView style={styles.EndsInContainer}>
              <Icon name="edit-time" size={8} color={colors.palette.grey845} />
              <CustomFastText style={styles.EndsInText}>{translate('homeLeaderboard.endsIn')}</CustomFastText>
              <CustomFastText style={styles.EndInTimeText}>{getLeaderboardEndsIn(lbEndTime)}</CustomFastText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.MiddleContainer}>
            <CustomView style={styles.PrizeContainer1}>
              <CustomView style={styles.PrizeContainer}>
                <CustomView style={styles.IconContainer}>
                  <CustomImage source={images.image_trophy_lb} style={styles.Icon} />
                </CustomView>
                <CustomView>
                  <CustomFastText style={styles.PrizeText}>{translate('homeLeaderboard.prize')}</CustomFastText>
                  <CustomFastText style={styles.PrizeValue}>₹{formatPrizePool(prizePool)}</CustomFastText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.PaidContainer}>
                <CustomView style={styles.IconContainer}>
                  <CustomImage source={images.image_coins_lb} style={styles.Icon} />
                </CustomView>
                <CustomView>
                  <CustomFastText style={styles.PrizeText}>Paid Places</CustomFastText>
                  <CustomFastText style={styles.PrizeValue}>{paidPlaces}</CustomFastText>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.BottomInnerContainer}>
        {(rank > 0)
          ? (
            <CustomView style={styles.RankContainer}>
              <CustomView style={styles.RankTextContainer}>
                <CustomFastText style={styles.RankText} numberOfLines={1}>{rank}</CustomFastText>
              </CustomView>
              <CustomView style={styles.UsernameContainer}>
                <CustomFastText style={styles.RankText} numberOfLines={1}>{username}</CustomFastText>
              </CustomView>
              <CustomView style={styles.CoinContainer}>
                <CustomFastText style={styles.RankText} numberOfLines={1}>{formatDecimal(coins || 0)}</CustomFastText>
              </CustomView>
              <CustomView style={styles.CoinContainer}>
                <CustomFastText style={styles.WinText} numberOfLines={1}>₹{formatDecimal(winning || 0)}</CustomFastText>
              </CustomView>
            </CustomView>
          )
          : (
            <CustomFastText style={styles.NoRankText} numberOfLines={1}>{'Play cash games to reveal your rank'}</CustomFastText>
          )}
      </CustomView>
    </CustomTouchableOpacity>
  )
}

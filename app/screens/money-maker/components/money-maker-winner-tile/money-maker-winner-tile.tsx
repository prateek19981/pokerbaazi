import { getAvatarIcon, getImage } from '@assets'
import {
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomTouchableOpacity,
  CustomView,
  IconAvatar
} from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback } from 'react'
import { styles } from './money-maker-winner-tile.styles'

interface MoneyMakerWinnerTileProps {
  prizeAmount: string
  winnerName: string
  rank: number
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  winnerId: number
  state: string
  isDeal?: boolean
  isCarousel?: boolean
}

const rankConfig = {
  '1': {
    medalImage: getImage('image_the_moneymaker_rank_one'),
    ringImage: getImage('gold_ring'),
    gradientColors: [colors.palette.brown2D, colors.palette.brown5A],
    showMedal: false,
    medalSource: images.medal_rank_1
  },
  '2': {
    medalImage: getImage('image_the_moneymaker_rank_two'),
    ringImage: getImage('silver_ring'),
    gradientColors: [colors.palette.silver1B, colors.palette.silver36],
    showMedal: false
  },
  '3': {
    medalImage: getImage('image_the_moneymaker_rank_three'),
    ringImage: getImage('bronze_ring'),
    gradientColors: [colors.palette.red35, colors.palette.red6A3 ],
    showMedal: false
  }
}

const DefaultRankCard = ({ state, onPress, winnerName, winnerId, avatarId, activeAvatar, avatarExternalImage, prizeAmount, isDeal }) => (
  <CustomTouchableOpacity onPress={onPress} style={styles.DefaultContainerCard}>
    <CustomLinearGradient
      colors={['rgba(15, 15, 21, 0.80)', 'rgba(23, 23, 38, 0.80)']}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      angle={90}
      style={styles.DefaultUserContainer}
    >
      <CustomView style={styles.DefaultUserInnerContainer}>
        <CustomView style={styles.GoldenAvatarContainer}>
          <IconAvatar
            style={styles.OtherUserAvatarImage}
            icon={getAvatarIcon(avatarId)}
            activeAvatar={activeAvatar}
            avatarExternalImage={avatarExternalImage}
          />
        </CustomView>
        <CustomView style={styles.DefaultUserNameContainer}>
          <CustomFastText style={styles.GoldenWinnerName} numberOfLines={1}>
            {winnerName}
          </CustomFastText>
          <CustomFastText style={styles.GoldenWinnerLocation} numberOfLines={1}>
            {state}
          </CustomFastText>
          <CustomView style={styles.DefaultUserPrizeContainer}>
            <CustomImage source={getImage('image_the_moneymaker_cash_icon')} style={styles.RupeeIcon} />
            <CustomFastText style={styles.GoldenPrizeAmount}>
              ₹{convertNumberToCommasKLC(prizeAmount, true, false, false, true)}
            </CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      {isDeal && <CustomImage style={styles.DealIcon} resizeMode={'cover'} source={getImage('image_tcoc_deal_icon')} />}
    </CustomLinearGradient>
  </CustomTouchableOpacity>
)

const TopRankCard = ({
  rank,
  state,
  onPress,
  winnerName,
  winnerId,
  avatarId,
  activeAvatar,
  avatarExternalImage,
  prizeAmount,
  isCarousel,
  isDeal
}) => {

  const config = rankConfig[rank]
  if (!config) return null

  const renderTournamentRankBadge = (rank: string): JSX.Element | null => {
    if (rank > '3' || rank < '1') return null
    const badgeIcon =
      rank === '1'
        ? getImage('image_the_moneymaker_rank_one')
        : rank === '2'
          ? getImage('image_the_moneymaker_rank_two')
          : getImage('image_the_moneymaker_rank_three')
    return (
      <CustomView style={styles.SilverMedal}>
        <CustomImage source={badgeIcon} style={styles.MedalIcon} />
      </CustomView>
    )
  }

  return (
    <CustomTouchableOpacity onPress={onPress} style={isCarousel ? styles.Carousel : rank === '1' ? {} : styles.List}>
      {renderTournamentRankBadge(rank)}
      <CustomLinearGradient colors={['rgba(230, 230, 236, 0.24)', 'rgba(249, 239, 236, 1)', 'rgba(230, 230, 236, 0.18)'  ]}
        style={styles.CardInnerContainer}>
        <CustomLinearGradient
          colors={config.gradientColors}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          angle={90}
          style={styles.CardGradientBackground}
        />
        <CustomView style={styles.GoldenContainer}>
          <CustomView style={styles.DefaultUserInnerContainer}>
            <CustomView style={styles.GoldenAvatarRing}>
              <CustomImage source={config.ringImage} style={styles.AvatarRing} />
              <IconAvatar
                style={styles.GoldenAvatarImage}
                icon={getAvatarIcon(avatarId)}
                activeAvatar={activeAvatar}
                avatarExternalImage={avatarExternalImage}
              />
            </CustomView>
            <CustomView style={styles.DefaultUserNameContainer}>
              <CustomFastText style={styles.GoldenWinnerName} numberOfLines={1}>
                {winnerName}
              </CustomFastText>
              <CustomFastText style={styles.GoldenWinnerLocation} numberOfLines={1}>
                {state}
              </CustomFastText>
              <CustomView style={styles.DefaultUserPrizeContainer}>
                <CustomImage source={getImage('image_the_moneymaker_cash_icon')} style={styles.RupeeIcon} />
                <CustomFastText style={styles.GoldenPrizeAmount}>
                  ₹{convertNumberToCommasKLC(prizeAmount, true, false, false, true)}
                </CustomFastText>
              </CustomView>
            </CustomView>
          </CustomView>
          {isDeal && <CustomImage style={styles.DealIcon} resizeMode={'cover'} source={getImage('image_tcoc_deal_done')} />}
          {config.showMedal && <CustomImage style={styles.GoldenMedal} source={config.medalSource} />}
        </CustomView>
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )
}

export const MoneyMakerWinnerTile: React.FC<MoneyMakerWinnerTileProps> = observer((props) => {
  const { prizeAmount = 0, state, winnerName, rank, avatarId, activeAvatar, avatarExternalImage, winnerId, isDeal, isCarousel } = props
  const navigation = useNavigation()
  const store = useStores()

  const onPress = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, store.AuthStore, { tournament_username: winnerName, tournament_userId: winnerId } )
    navigation.navigate('DrawerMyCareer', { userId: winnerId, userName: winnerName, from: 'MoneyMakerWinnerTile' })
  }, [winnerId, winnerName])

  switch (rank.toString()) {
    case '1':
    case '2':
    case '3':
      return (
        <TopRankCard
          rank={rank.toString()}
          onPress={onPress}
          winnerName={winnerName}
          prizeAmount={prizeAmount}
          avatarId={avatarId}
          activeAvatar={activeAvatar}
          avatarExternalImage={avatarExternalImage}
          winnerId={winnerId}
          state={state}
          isCarousel={isCarousel}
          isDeal={isDeal}
        />
      )
    default:
      return (
        <DefaultRankCard
          state={state}
          onPress={onPress}
          winnerName={winnerName}
          prizeAmount={prizeAmount}
          avatarId={avatarId}
          activeAvatar={activeAvatar}
          avatarExternalImage={avatarExternalImage}
          winnerId={winnerId}
          isDeal={isDeal}
        />
      )
  }
})

import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { images } from '@utils'
import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import { Image, ImageBackground, View } from 'react-native'
import { getAllInTypeIcon, getDeckCardIcon, getGameTypeBanner, getHandRankIcon } from '../../bad-beat-counter.utils'
import { styles } from './bad-beat-hand-info-card.styles'
import { addKLCToNumber, convertNumberToCommasKLC, fixedToDecimal } from '@baazi-games/js-common-utils'
import { translate } from '@translate'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { colors } from '@theme'
import { BAD_BEAT_CARD_TYPES } from '@constants'

interface AnimatedCardProps {
  card: { cardSuit: string; cardValue: string; selected: boolean }
  isWin: boolean
  animatedValue: any
  index: number
  isStacked: boolean
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ card, index, isStacked, isWin, animatedValue }) => {
  const stackStyle = isStacked ? { marginLeft: index === 0 ? 0 : -15 } : { marginLeft: 0 }
  const animatedStyle = useAnimatedStyle(() => {
    if (card?.selected) {
      const color = colors.palette[isWin ? 'orangeFE8' : 'blue47D']
      return {
        shadowColor: color,
        borderColor: color,
        borderWidth: interpolate(animatedValue.value, [0, 1], [0, 1.5]),
        padding: interpolate(animatedValue.value, [0, 1], [0, 0.5]),
        shadowRadius: interpolate(animatedValue.value, [0, 1], [0, 10]),
      }
    } else {
      return styles.DefaultCardStyle
    }
  })
  return (
    <Animated.View style={[stackStyle, styles.CardImageContainer, animatedStyle]}>
      {
        card?.selected
          ? <CustomImage style={styles.CardImage} resizeMode={'cover'} source={images[getDeckCardIcon(card)]} />
          : (<CustomImageBackground source={images[getDeckCardIcon(card)]} style={styles.CardImage} resizeMode={'cover'}>
                <View style={styles.Overlay}></View>
          </CustomImageBackground>)
      }
    </Animated.View>
  )
}

const EquityTag = ({ playerTag, winner, equity }) => {
  const equityStyle = playerTag === BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS ? styles.PlayerAContainerStyle : styles.PlayerBContainerStyle
  return (
    <View style={[styles.EquityContainer, equityStyle, { backgroundColor: winner ? colors.palette.green04 : colors.palette.redE8 }]}>
      <CustomText style={styles.EquityText}>{`${fixedToDecimal(equity, 2, true, false)}%`}</CustomText>
    </View>
  )
}

interface BadBeatHandInfoCardProps {
  ref: any
  data: any
  deckCardsMode: 'default' | 'highlight'
  isPlatformBadBeatAvailable: boolean
  index?: number
  selectedBadBeatType?: 'given' | 'received'
}

export const BadBeatHandInfoCard: React.FC<BadBeatHandInfoCardProps> = forwardRef((props, ref) => {
  const { data = {}, deckCardsMode, isPlatformBadBeatAvailable, index, selectedBadBeatType } = props
  const animatedValue = useSharedValue(deckCardsMode === 'default' ? 0 : 1)

  const {
    timestamp,
    gameType,
    smallBlind,
    bigBlind,
    communityCards,
    playerACards,
    playerAEquity,
    playerBEquity,
    playerBCards,
    profitLoss,
    tournamentTitle,
    playerAHandType,
    playerBHandType,
    roundType = 'PREFLOP',
    playerAUsername,
    playerBUsername,
  } = data
  const [gameTypeBannerAspectRatio, setGameTypeBannerAspectRatio] = useState(-1)

  const gameTypeBanner = images[getGameTypeBanner(gameType)]
  const isWin = isPlatformBadBeatAvailable ? profitLoss > 0 : selectedBadBeatType === 'given'
  const gameStakeIcon = tournamentTitle ? 'image_bad_beat_cup' : 'image_bad_beat_coin'
  const gameStakesTitle = tournamentTitle || `${smallBlind}/${bigBlind}`
  const arrowIcon = profitLoss > 0 ? 'image_bad_beat_arrow_green' : 'image_bad_beat_arrow_red'

  useEffect(() => {
    Image.getSize(gameTypeBanner?.uri, (w, h) => {
      const ratio = w / h
      setGameTypeBannerAspectRatio(ratio)
    })
  }, [gameTypeBanner])

  useEffect(() => {
    animatedValue.value = deckCardsMode === 'highlight' ? 1 : 0
  }, [deckCardsMode, data])

  useImperativeHandle(ref, () => ({
    animate: () => {
      animatedValue.value = 0
      animatedValue.value = withTiming(1, { duration: 800 })
    },
  }))

  const renderDeckCards = (id: string, cards: any[]) => {
    const isCommunityCards = id === BAD_BEAT_CARD_TYPES.COMMUNITY_CARDS
    const isStacked = cards?.length > 2 && !isCommunityCards
    return (
      <View style={styles.CardsViewContainer}>
        <View style={styles.CardContainer}>
          {cards?.map((card: any, index: number) => {
            const key = `${getDeckCardIcon(card)} + ${index}`
            return <AnimatedCard key={key} index={index} isStacked={isStacked} card={card} isWin={isWin} animatedValue={animatedValue} />
          })}
        </View>
      </View>
    )
  }

  return (
    <View style={styles.Main} testID={index === 0 ? 'bbc_hand_1' : undefined}>
      <ImageBackground source={images['image_bad_beat_bg_win_loss']} style={styles.HeaderBackground}>
        <View style={styles.HeaderContainer}>
          <CustomImageBackground style={styles.HeaderBanner} resizeMode="cover" source={images['image_bad_beat_hand_info_header_left']}>
            <CustomImage resizeMode="contain" source={images[getHandRankIcon(playerAHandType)]} style={styles.HandRankIconLeft} />
          </CustomImageBackground>
          <CustomImage style={styles.HeaderBannerVS} resizeMode="cover" source={images['image_bad_beat_hand_info_header_vs']} />
          <CustomImageBackground style={styles.HeaderBanner} resizeMode="cover" source={images['image_bad_beat_hand_info_header_right']}>
            <CustomImage resizeMode="contain" source={images[getHandRankIcon(playerBHandType)]} style={styles.HandRankIconRight} />
          </CustomImageBackground>
        </View>
      </ImageBackground>
      <View style={styles.GameTypeContainer}>
        <CustomImage
          resizeMode="contain"
          source={gameTypeBanner}
          style={[styles.GameTypeBanner, { aspectRatio: gameTypeBannerAspectRatio }]}
        />
        <CustomText style={styles.HandPlayerTime}>{timestamp}</CustomText>
      </View>
      <View style={styles.GameStakesContainer}>
        <View style={[styles.FlexRow, styles.LargeTitle]}>
          <CustomImage source={images[gameStakeIcon]} style={styles.GameStakesIcon} />
          <CustomText numberOfLines={1} style={styles.GameStakesTitle}>
            {gameStakesTitle}
          </CustomText>
          {tournamentTitle?.length > 0 && (
            <CustomText style={styles.blindDetails}>
              ({convertNumberToCommasKLC(smallBlind)}/{convertNumberToCommasKLC(bigBlind)})
            </CustomText>
          )}
        </View>
        <View style={styles.FlexRow}>
          <CustomText style={styles.GameWinAmount}>
            {Math.abs(profitLoss) > 999 ? addKLCToNumber(Math.round(Math.abs(profitLoss))) : Math.abs(profitLoss)}
          </CustomText>
          <CustomImage source={images[arrowIcon]} style={styles.GameWinArrowIcon} />
        </View>
      </View>
      <View style={[styles.CardsContainer, styles.Center]}>
        <CustomText style={[styles.CardsViewTitle, styles.Center]} numberOfLines={1}>{translate(`badBeatCounter.communityCards`)}</CustomText>
        {renderDeckCards(BAD_BEAT_CARD_TYPES.COMMUNITY_CARDS, communityCards)}
      </View>
      <View style={styles.CardsContainer}>
        <View style={styles.Cards}>
          <View style={styles.Row}>
            <CustomText style={styles.CardsViewTitle} numberOfLines={1}>{isPlatformBadBeatAvailable ? (playerAUsername || translate(`badBeatCounter.playerA`)) : (playerAUsername || translate(`badBeatCounter.myCards`))}</CustomText>
            <EquityTag equity={playerAEquity} playerTag={BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS } winner={playerAEquity >= playerBEquity} />
          </View>
          <View style={styles.Row}>
            <EquityTag equity={playerBEquity} playerTag={BAD_BEAT_CARD_TYPES.PLAYER_B_CARDS} winner={playerBEquity >= playerAEquity} />
            <CustomText style={styles.CardsViewTitle} numberOfLines={1}>{isPlatformBadBeatAvailable ? (playerBUsername || translate(`badBeatCounter.playerB`)) : (playerBUsername || translate(`badBeatCounter.opponent`))}</CustomText>
          </View>
        </View>
        <View style={styles.Cards}>
          {renderDeckCards(BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS, playerACards)}
          {renderDeckCards(BAD_BEAT_CARD_TYPES.PLAYER_B_CARDS, playerBCards)}
        </View>
      </View>
      <CustomImageBackground source={images['image_bad_beat_hand_info_footer_bg']} style={styles.FooterContainer}>
        <CustomImage resizeMode="contain" source={images[getAllInTypeIcon(roundType)]} style={styles.AllInTypeIcon} testID={index === 0 ? "all_in_stage" : undefined} />
      </CustomImageBackground>
    </View>
  )
})

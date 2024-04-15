import { CustomImage, CustomImageBackground, CustomText, Icon } from '@components'
import { images } from '@utils'
import React, { useEffect, useState } from 'react'
import { Image, ImageBackground, View } from 'react-native'
import { getAllInTypeIcon, getCardType, getGameTypeBanner, getHandRankIcon, handWinner } from '../../bad-beat-counter.utils'
import { styles } from './bad-beat-hand-info-card.styles'
import { addKLCToNumber, convertNumberToCommasKLC, fixedToDecimal } from '@baazi-games/js-common-utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { BAD_BEAT_CARD_TYPES } from '@constants'
import { getPokerDeckCardImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'

interface CardProps {
  card: { cardSuit: string; cardValue: string; selected: boolean }
  isWin: boolean
  index: number
  isStacked: boolean
}

const Card: React.FC<CardProps> = ({ card, index, isStacked, isWin }) => {
  const stackStyle = isStacked ? { marginLeft: index === 0 ? 0 : -15 } : { marginLeft: 0 }
  const color = colors.palette[isWin ? 'orangeFE8' : 'blue47D']

  const cardStyle = card?.selected ? { shadowColor: color, borderColor: color, ...styles.HighlightedCardStyle } : styles.DefaultCardStyle

  return (
    <View style={[stackStyle, styles.CardImageContainer, cardStyle]}>
      {card?.selected ? (
        <CustomImage style={styles.CardImage} resizeMode={'stretch'} source={getPokerDeckCardImage('bigFoot', getCardType(card))} />
      ) : (
        <CustomImageBackground source={getPokerDeckCardImage('bigFoot', getCardType(card))} style={styles.CardImage} resizeMode={'stretch'}>
          <View style={styles.Overlay}></View>
        </CustomImageBackground>
      )}
    </View>
  )
}

const EquityTag = ({ playerTag, winner, equity, isTie }) => {
  const equityStyle = playerTag === BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS ? styles.PlayerAContainerStyle : styles.PlayerBContainerStyle
  return (
    <View
      style={[
        styles.EquityContainer,
        equityStyle,
        { backgroundColor: isTie ? colors.palette.yellow60 : winner ? colors.palette.green04 : colors.palette.redE8 },
      ]}
    >
      <CustomText style={styles.EquityText}>{`${fixedToDecimal(equity, 2, true, false)}%`}</CustomText>
    </View>
  )
}

interface BadBeatHandInfoCardProps {
  data: any
  isUserBadBeats: boolean
  index?: number
  selectedBadBeatType?: 'given' | 'received'
}

export const BadBeatHandInfoCard: React.FC<BadBeatHandInfoCardProps> = (props) => {
  const { data = {}, isUserBadBeats, index, selectedBadBeatType } = props

  const {
    timestamp,
    gameType,
    smallBlind,
    bigBlind,
    communityCards,
    playerACards,
    playerBCards,
    profitLoss,
    tournamentTitle,
    playerAHandType,
    playerBHandType,
    roundType = 'PREFLOP',
    playerAUsername,
    playerBUsername,
    playerAEquity,
    playerBEquity,
    playerAWinPercentage,
    playerBWinPercentage,
    playerATiePercentage,
    badBeatGivenBy,
  } = data
  const [gameTypeBannerAspectRatio, setGameTypeBannerAspectRatio] = useState(-1)

  const gameTypeBanner = images[getGameTypeBanner(gameType)]
  const isPlayerAHandWinnner = handWinner(isUserBadBeats, selectedBadBeatType, playerAUsername, badBeatGivenBy, profitLoss)

  const gameStakeIcon = tournamentTitle ? 'image_games_tournament_prize' : 'image_games_chip'
  const gameStakesTitle = tournamentTitle || `${smallBlind}/${bigBlind}`

  useEffect(() => {
    Image.getSize(gameTypeBanner?.uri, (w, h) => {
      const ratio = w / h
      setGameTypeBannerAspectRatio(ratio)
    })
  }, [gameTypeBanner])

  const renderDeckCards = (id: string, cards: any[]) => {
    const isCommunityCards = id === BAD_BEAT_CARD_TYPES.COMMUNITY_CARDS
    const isStacked = cards?.length > 2 && !isCommunityCards
    return (
      <View style={styles.CardContainer}>
        {cards?.map((card: any, index: number) => {
          const key = `${getCardType(card)} + ${index}`
          return <Card key={key} index={index} isStacked={isStacked} card={card} isWin={isPlayerAHandWinnner} />
        })}
      </View>
    )
  }

  const isPlayerAWinner =
    playerAWinPercentage && playerBWinPercentage ? playerAWinPercentage > playerBWinPercentage : playerAEquity > playerBEquity
  const isPlayerBWinner =
    playerAWinPercentage && playerBWinPercentage ? playerBWinPercentage > playerAWinPercentage : playerBEquity > playerAEquity
  const isTie =
    playerAWinPercentage && playerBWinPercentage ? playerAWinPercentage === playerBWinPercentage : playerAEquity === playerBEquity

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
          <Icon name={profitLoss > 0 ? 'profit' : 'loss'} color={profitLoss > 0 ? colors.palette.green04A : colors.palette.redA00} size={12 * Device.tableScale} />
        </View>
      </View>
      <View style={[styles.CardsContainer, styles.Center]}>
        <CustomText style={[styles.CardsViewTitle, styles.Center]} numberOfLines={1}>
          {translate(`badBeatCounter.communityCards`)}
        </CustomText>
        {renderDeckCards(BAD_BEAT_CARD_TYPES.COMMUNITY_CARDS, communityCards)}
        {!!playerATiePercentage && (
          <CustomText style={[styles.TieContainer, styles.Center]}>
            Tie: <CustomText style={styles.CardsViewTitle}>{`${fixedToDecimal(playerATiePercentage, 2, true, false)}%`}</CustomText>
          </CustomText>
        )}
      </View>
      <View style={styles.CardsContainer}>
        <View style={styles.Cards}>
          <View style={styles.Row}>
            <CustomText style={styles.CardsViewTitle} numberOfLines={1}>
              {isUserBadBeats
                ? playerAUsername || translate(`badBeatCounter.myCards`)
                : playerAUsername || translate(`badBeatCounter.playerA`)}
            </CustomText>
            <EquityTag
              equity={playerAWinPercentage ?? playerAEquity}
              playerTag={BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS}
              winner={isPlayerAWinner}
              isTie={isTie}
            />
          </View>
          <View style={styles.Row}>
            <EquityTag
              equity={playerBWinPercentage ?? playerBEquity}
              playerTag={BAD_BEAT_CARD_TYPES.PLAYER_B_CARDS}
              winner={isPlayerBWinner}
              isTie={isTie}
            />
            <CustomText style={styles.CardsViewTitle} numberOfLines={1}>
              {isUserBadBeats
                ? playerBUsername || translate(`badBeatCounter.opponent`)
                : playerBUsername || translate(`badBeatCounter.playerB`)}
            </CustomText>
          </View>
        </View>
        <View style={styles.Cards}>
          {renderDeckCards(BAD_BEAT_CARD_TYPES.PLAYER_A_CARDS, playerACards)}
          {renderDeckCards(BAD_BEAT_CARD_TYPES.PLAYER_B_CARDS, playerBCards)}
        </View>
      </View>
      <CustomImageBackground source={images['image_bad_beat_hand_info_footer_bg']} style={styles.FooterContainer}>
        <CustomImage
          resizeMode="contain"
          source={images[getAllInTypeIcon(roundType)]}
          style={styles.AllInTypeIcon}
          testID={index === 0 ? 'all_in_stage' : undefined}
        />
      </CustomImageBackground>
    </View>
  )
}

import { getImage } from '@assets'
import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  CustomShadowedView,
  CustomShimmerPlaceholder,
  IconCard,
  LoadProgress
} from '@components'
import { config } from '@config'
import { GameVariantColorPresets, GameVariants } from '@constants'
import { DefaultCareerData } from '@models'
import { UserCareerStatsData } from '@services'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { ITEM_HEIGHT, makeStyles } from './top-scores-cash.styles'

interface ITopScoresCashProps {
  getCashCareerStats: () => Promise<UserCareerStatsData>
}

const Loader: FC = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    config.ENABLE_SHIMMER_PLACEHOLDER
      ? <CustomShimmerPlaceholder
        count={5}
        style={styles.ShimmerPlaceholder}
        containerStyle={styles.ShimmerPlaceholderContainer}
        incrementalDelay={0}
        duration={1500}
      />
      : <LoadProgress visible={true} />
  )
}

interface IHoleCards {
  holeCards: any
  overlap: boolean
  cardType: 'HOLE' | 'FLOP' | 'TURN' | 'RIVER'
}

const HoleCards: FC<IHoleCards> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { holeCards, overlap = true, cardType = '' } = props
  const cards: Array<any> = []
  if (cardType === 'HOLE' || !holeCards.isRIT) {
    const renderCards = holeCards.data[0]
    const marginRight = overlap ? 0 : 3
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? (-i * 3) : 0
      cards.push(
        <IconCard
          deckType={'tabIcons'}
          key={`key${i}`}
          cardType={renderCards[i]}
          style={[styles.cardIcon, { marginRight, left }]}
        />
      )
    }
    return (
      <View style={styles.HoleCardsContainer} >
        {cards}
      </View>
    )
  } else {
    if (holeCards.isRIT) {
      const renderCardsFirstRow = holeCards.data[0]
      const renderCardsSecondRow = holeCards.data[1]
      const marginRight = overlap ? 0 : 3
      for (let i = 0; i < renderCardsFirstRow.length; i++) {
        const left = overlap ? (-i * 3) : 0
        cards.push(
          <View key={`key-rit-${i}`} style={styles.cardIconRitContainer}>
            <IconCard
              deckType={'tabIcons'}
              key={`key-rit-first-${i}`}
              cardType={renderCardsFirstRow[i]}
              style={[styles.cardIcon, { marginRight, left }]}
            />
            <IconCard
              deckType={'tabIcons'}
              key={`key-rit-second-${i}`}
              cardType={renderCardsSecondRow[i]}
              style={[styles.cardIconRIT, { marginRight, left }]}
            />
          </View>
        )
      }
      return (
        <View style={styles.HoleCardsContainer} >
          {cards}
        </View>
      )
    } else {
      return null
    }
  }
}

const getContentValue = (smallBlind: number, bigBlind: number): string => {
  if (smallBlind && bigBlind) {
    return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
  } else {
    return ''
  }
}

const TopScoresCashComponent: React.FunctionComponent<ITopScoresCashProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { getCashCareerStats } = props

  const [careerData, setCareerData] = useState<UserCareerStatsData>(DefaultCareerData)
  const [isCareerDataLoading, setIsCareerDataLoading] = useState<boolean>(true)

  const getCareerStats = useCallback(async () => {
    const careerStatsData = await getCashCareerStats()
    setCareerData(careerStatsData)
    setIsCareerDataLoading(false)
  }, [getCashCareerStats])

  useEffect(() => {
    getCareerStats()
  }, [getCareerStats])

  const renderItem = useCallback(({ item }) => {
    const isRIT = item.isRIT
    const playerCards = {
      isRIT,
      data: [item.playerCards]
    }
    const tableCards = item.tableCards
    const tableCardsRIT = item.tableCardsRIT
    const plusSign = item.win >= 0 ? '+' : ''
    const flop = {
      isRIT: isRIT && tableCards[0] !== tableCardsRIT[0],
      data: [
        [tableCards[0] || 'card_back', tableCards[1] || 'card_back', tableCards[2] || 'card_back'],
        [tableCardsRIT[0] || 'card_back', tableCardsRIT[1] || 'card_back', tableCardsRIT[2] || 'card_back']
      ]
    }
    const turn = {
      isRIT: isRIT && tableCards[3] !== tableCardsRIT[3],
      data: [
        [tableCards[3] || 'card_back'],
        [tableCardsRIT[3] || 'card_back']
      ]
    }
    const river = {
      isRIT: isRIT && tableCards[4] !== tableCardsRIT[4],
      data: [
        [tableCards[4] || 'card_back'],
        [tableCardsRIT[4] || 'card_back']
      ]
    }

    let smallBlind = Number(item.bigBlind) / 2
    if (Number(item.bigBlind) === 5) {
      smallBlind = 2
    } else if (Number(item.bigBlind) === 25) {
      smallBlind = 10
    }

    let miniGamesTypeId = 1
    if (item.playerCards.length === 4) {
      miniGamesTypeId = 2
    } else if (item.playerCards.length === 5) {
      miniGamesTypeId = 17
    } else if (item.playerCards.length === 6) {
      miniGamesTypeId = 20
    } else if (item.playerCards.length === 3) {
      miniGamesTypeId = 21
    }

    return (
      <CustomShadowedView style={styles.ListItemContainer}>
        <View style={styles.AmountBlindContainer}>
          <View style={styles.WinAmountContainer}>
            <CustomFastText style={[styles.WinAmountText, (item.win < 0) && styles.LossAmountText]}>{`${plusSign}${convertNumberToCommasKLC(item.win, true, false, false, false)}`}</CustomFastText>
            <CustomFastText style={styles.LabelText}>Winnings</CustomFastText>
          </View>
          <View style={styles.BlindsContainer}>
            <View style={styles.BlindIconValueContainer}>
              <CustomImage source={images.image_games_chip} style={styles.BlindIcon} />
              <CustomFastText style={styles.BlindAmountText}>{getContentValue(Number(smallBlind), Number(item.bigBlind))}</CustomFastText>
            </View>
            <CustomFastText style={[styles.LabelText, styles.BlindsLabelText]}>Blinds</CustomFastText>
          </View>
        </View>
        <View style={styles.CardsContainer}>
          <View style={styles.SelfCardsContainer}>
            <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Hole Cards</CustomFastText>
            <HoleCards cardType={'HOLE'} overlap={true} holeCards={playerCards}/>
          </View>
          <View style={styles.CommunityCardsContainer}>
            <View style={styles.FlopContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Flop</CustomFastText>
              <HoleCards cardType={'FLOP'} overlap={false} holeCards={flop}/>
            </View>
            <View style={styles.TurnContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Turn</CustomFastText>
              <HoleCards cardType={'TURN'} overlap={false} holeCards={turn}/>
            </View>
            <View style={styles.RiverContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>River</CustomFastText>
              <HoleCards cardType={'RIVER'} overlap={false} holeCards={river}/>
            </View>
          </View>
        </View>
        <View style={styles.DateContainer}>
          <CustomFastText style={styles.Date}>
            {formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY)}
          </CustomFastText>
        </View>
        <View style={[styles.GameTypeBadge, GameVariantColorPresets[miniGamesTypeId]]}>
          <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[miniGamesTypeId] ? GameVariants[miniGamesTypeId].toUpperCase() : GameVariants[1].toUpperCase()}</CustomFastText>
        </View>
      </CustomShadowedView>
    )
  }, [])

  return (
    <View style={styles.ScoreContainer}>
      <View style={styles.ScoreTitleContainer}>
        <CustomImage source={getImage('top_score_yellow')} style={styles.ImageIcon} />
        <CustomFastText style={styles.ScoreTitle}>
          Top 5 Hands <CustomFastText style={[styles.ScoreTitle, styles.ScoreSubText]}>(Last 3 Months)</CustomFastText>
        </CustomFastText>
      </View>
      {
        isCareerDataLoading
          ? <Loader />
          : <CustomFlashList
            data={careerData?.topScoresCash || []}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            keyExtractor={item => `${String(item.date)}-${item.bigBlind}-${item.win}-${String(item.playerCards)}`}
            containerStyle={styles.ListContainer}
            contentContainerStyle={styles.FlashListContentContainer}
            emptyListMessage={'No top scores available'}
            emptyListImage={images.image_no_leaderboard}
          />
      }
    </View>
  )
}

export const TopScoresCash = memo(TopScoresCashComponent)

import React, { memo, ReactElement, JSX } from 'react'

import { CustomFastText, CustomImage, CustomView, IconCard } from '@components'
import { convertNumberToCommasKLC, ScrollView } from '@utils'
import { PokerTableType, useStores } from '@models'
import { playerActionText } from '../hand-detail/hand-detail'

import { styles } from './hand-summary.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'
import { HandSplashDetails } from '../../../../../poker-tables/poker-table-main/poker-table-main-state.props'
import { CardType, DeckType, getImage } from '@assets'
import { ViewStyle } from 'react-native'

export interface HandSummaryProps {
  data?: PokerModalHandHistoryDataRef
  handIndex?: number
  showEvChop?: boolean
}

interface HoleCards {
  holeCards: CardType[]
  backCardType?: DeckType
  frontCardType?: DeckType
}

const HoleCards = (props: HoleCards): JSX.Element => {
  const { holeCards, backCardType = 'classic', frontCardType = 'classic' } = props
  const cards: ReactElement[] = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(
      <IconCard
        key={`key${i}`}
        deckType={holeCards[i] === 'CB' ? backCardType : frontCardType}
        cardType={holeCards[i]}
        style={[styles.CardIcon, styles.AbsolutePosition, { left: i * 17 }]}
      />
    )
  }
  return <CustomView style={styles.HoleCardsContainer}>{cards}</CustomView>
}

export const EVCashoutTag = ({ style }: { style?: ViewStyle }): JSX.Element => (
  <CustomView style={[styles.EVCashoutTagContainer, { ...style }]}>
    <CustomImage source={getImage('ev_cashout')} style={styles.EVCashoutImage} />
    <CustomFastText style={styles.EVCashoutText}>EV Cashout</CustomFastText>
  </CustomView>
)

export const SplashTag = ({ style, isMegaSplash = false }: { style?: ViewStyle; isMegaSplash?: boolean }): JSX.Element => (
  <CustomView style={[styles.SplashTagContainer, { ...style }]}>
    <CustomFastText style={styles.SplashTypeText}>{isMegaSplash ? 'Mega Splash' : 'Splash'}</CustomFastText>
  </CustomView>
)

export const HandSummary = memo((props: HandSummaryProps) => {
  const { data, handIndex } = props
  const store = useStores()
  const {
    communityCards = [],
    communityCardsRIT = [],
    communityCardsDoubleBoard = [],
    hasRit2,
    communityCardsThirdBoard = [],
    isBombPot,
    isDoubleBoard,
    totalPot = 0,
    playerDetails = [],
    splashDetails = {} as HandSplashDetails,
    bigBlind = data?.gameBigBlind || 1
  } = data?.handHistory[handIndex || 0] || {}
  const communityCardsSecondBoard = isDoubleBoard ? communityCardsDoubleBoard : communityCardsRIT

  const table = store.PokerTables.activeTable as PokerTableType
  // const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  // const { frontCardType, backCardType } = currentTheme || {}
  const frontCardType: DeckType = 'tabIcons'
  const backCardType: DeckType = 'classic'

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollContentContainer}>
      {playerDetails.length > 0 && (
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.CommunityCardsContainer}>
            <CustomFastText numberOfLines={1} style={styles.ItemText}>Community Cards</CustomFastText>
            <CustomView style={styles.HandTypeContainer}>
              {!table.c?.gameState?.ngeGameConfig?.isRit && !!(hasRit2 || communityCardsRIT.length) && <CustomImage source={getImage(hasRit2 ? 'rit_plus_one' : 'rit')} style={styles.HandTypeIcon} contentFit={'contain'} />}
              {isBombPot
                ? (
                  <CustomView style={styles.BombPotContainer}>
                    <CustomFastText style={styles.BombPotText}>Bomb Pot</CustomFastText>
                  </CustomView>
                )
                : null}
            </CustomView>
          </CustomView>
          <CustomView>
            <CustomView style={styles.CommunityCardContainer}>
              {communityCards.map((card, index) =>
                <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.CardIcon} />
              )}
            </CustomView>
            {communityCardsSecondBoard.length
              ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                {communityCardsSecondBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={styles.CardIcon} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.CardIcon} />
                )}
              </CustomView>
              : null}
            {communityCardsThirdBoard.length
              ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                {communityCardsThirdBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={styles.CardIcon} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.CardIcon} />
                )}
              </CustomView>
              : null}
          </CustomView>
        </CustomView>
      )}
      <CustomView style={styles.HandsContainer}>
        <CustomView style={styles.PotDetails}>
          <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
          <CustomFastText style={styles.PotAmountText}>
            {convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})
          </CustomFastText>
        </CustomView>
        <CustomView style={styles.PlayerDetails}>
          {playerDetails.map((item) => {
            const isSelf = item.username === store.AuthStore.userNickname
            return (
              <CustomView key={item.username} style={styles.ItemContainer}>
                <CustomView style={styles.Item}>
                  <CustomView style={styles.PlayerInfo}>
                    <CustomView style={styles.NamePositionContainer}>
                      <CustomView style={[styles.EventContainer, styles.ActionText, styles.GreyBackground]}>
                        <CustomFastText style={styles.EventText}>{playerActionText(item.userPosition)}</CustomFastText>
                      </CustomView>
                      <CustomFastText numberOfLines={1} style={[styles.ItemText, styles.ItemTextName, isSelf ? styles.ItemSelfText : {}]}>
                        {item.username}
                      </CustomFastText>
                    </CustomView>
                    <CustomView style={item.holeCards.length ? styles.HoleCards : {}}>
                      <HoleCards holeCards={item.holeCards} backCardType={backCardType} frontCardType={frontCardType} />
                    </CustomView>
                  </CustomView>
                  <CustomView style={styles.ItemRightBox}>
                    {(item?.evChopDetails?.isAvailed || item?.splashDetails?.splashDropAmount)
                      ? (
                        <CustomView style={styles.PlayerSpecialFeature}>
                          {item?.evChopDetails?.isAvailed ? <EVCashoutTag /> : null}
                          {item?.splashDetails?.splashDropAmount ? <SplashTag isMegaSplash={splashDetails?.isMegaSplash} /> : null}
                        </CustomView>
                      )
                      : null}
                    <HandText item={item} />
                    <CustomFastText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText]}>
                      {`${item.winningAmount > 0 ? '+' : ''}`}
                      {convertNumberToCommasKLC(item.winningAmount, true, false, false)} (
                      {PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})
                    </CustomFastText>
                  </CustomView>
                </CustomView>
              </CustomView>
            )
          })}
        </CustomView>
      </CustomView>
    </ScrollView>
  )
})

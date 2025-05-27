import React, { memo, ReactElement, JSX } from 'react'

import { CustomFastText, CustomImage, CustomView, IconCard } from '@components'
import { convertNumberToCommasKLC, playerActionText, ScrollView } from '@utils'
import { PokerTableType, useStores } from '@models'

import { styles } from './hand-summary.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'
import { HandSplashDetails } from '../../../../../poker-tables/poker-table-main/poker-table-main-state.props'
import { CardType, DeckType, getImage } from '@assets'
import { ImageStyle, ViewStyle } from 'react-native'
import { StyleType } from '../../poker-modal-hand-history.props'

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

export const getStyles = (index: number, type: StyleType ): ImageStyle[] | ViewStyle[] => {
  if (index === 0) {
    return [styles.CardIcon, type === StyleType.VIEW ? styles.InitialCardWithoutBorder : styles.InitialCardBack]
  } else {
    return [styles.CardIcon, type === StyleType.VIEW ? styles.NextCardWithoutBorder : styles.NextCardBack]
  }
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
        style={getStyles(i, StyleType.IMAGE)}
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
  // const tableThemeSettings = store.PokerTables.pokerTableSettings.tableThemeSettings
  // const { frontCardType, backCardType } = tableThemeSettings || {}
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
                <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={getStyles(index, StyleType.IMAGE)} />
              )}
            </CustomView>
            {communityCardsSecondBoard.length
              ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                {communityCardsSecondBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={getStyles(index, StyleType.VIEW)} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={getStyles(index, StyleType.IMAGE)} />
                )}
              </CustomView>
              : null}
            {communityCardsThirdBoard.length
              ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                {communityCardsThirdBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={getStyles(index, StyleType.VIEW)} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={getStyles(index, StyleType.IMAGE)} />
                )}
              </CustomView>
              : null}
          </CustomView>
        </CustomView>
      )}
      <CustomView style={styles.HandsContainer}>
        <CustomView style={styles.PotDetails}>
          <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
          <CustomView style= {styles.PotAmountContainer}>
            <CustomFastText style={styles.PotAmountText}>
              {convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})
            </CustomFastText>
            {splashDetails?.splashDropAmount
              ? (
                <CustomView style={styles.SplashInfoIcon}>
                  <CustomFastText style={styles.SplashInfoIconText}>
                    {`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}
                  </CustomFastText>
                  <CustomFastText style={styles.SplashInfoIconText}>
                    {convertNumberToCommasKLC(splashDetails?.splashDropAmount, true, false, false)}
                  </CustomFastText>
                </CustomView>
              )
              : null}
            {splashDetails?.splashSharedAmount
              ? <CustomFastText style={styles.SharedBonusText}>{`${convertNumberToCommasKLC(splashDetails.splashSharedAmount, true, false, false)} Splash divided among ${playerDetails.length} players`}</CustomFastText>
              : null}
          </CustomView>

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
                          {item?.splashDetails?.splashContestedAmount ? <SplashTag isMegaSplash={splashDetails?.isMegaSplash} /> : null}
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

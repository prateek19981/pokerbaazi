import { CardType, DeckType, getImage } from '@assets'
import { CustomView, CustomFastText, CustomImage, IconCard } from '@components'
import { convertNumberToCommasKLC } from '@services'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import React from 'react'
import { EVCashoutTag } from '../hand-summary/hand-summary'
import { getActionColorTheme, playerActionText } from '../hand-detail/hand-detail'
import { PokerTableType, useStores } from '@models'
import { styles } from '../hand-detail/hand-detail.style'

export const FrontCardCount = {
  Preflop: 0,
  Flop: 3,
  Turn: 4,
  River: 5
}

interface DetailItemProps {
  data: Array<any>
  roundName: string
  isDoubleBoard?: boolean
  communityCards: CardType[]
  communityCardsSecondBoard: CardType[]
  communityCardsThirdBoard: CardType[]
  frontCardType: DeckType
  backCardType: DeckType
  totalEVChop: boolean
  splashDetails: { splashDropAmount?: number; isMegaSplash?: boolean }
  ante: number
  bigBlind: number
  isBombPot?: boolean
  lastRound?: any
  index: number
  hasRit2: boolean
}

const DetailItem: React.FC<DetailItemProps> = ({
  data,
  roundName,
  isDoubleBoard,
  hasRit2,
  communityCards,
  communityCardsSecondBoard,
  communityCardsThirdBoard,
  frontCardType,
  backCardType,
  totalEVChop,
  splashDetails,
  ante,
  bigBlind,
  isBombPot,
  lastRound,
  index
}) => {
  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType

  return (
    <CustomView key={`tp-s${roundName}-${index}`} style={styles.TurnsContainer}>
      <CustomView style={styles.ItemHeader}>
        <CustomView style={styles.ItemHeaderContainer}>
          <CustomFastText style={styles.ItemHeaderText}>{roundName}</CustomFastText>
          {totalEVChop && roundName.toLowerCase() === lastRound[0].toLowerCase() ? <EVCashoutTag style={styles.EVCashoutTag} /> : null}
        </CustomView>

        <CustomView style={styles.FeatureContainer}>
          <CustomView style={styles.HandTypeContainer}>
            {!table.c?.gameState?.ngeGameConfig?.isRit && !!(hasRit2 || (!isDoubleBoard && communityCardsSecondBoard.length)) && <CustomImage source={getImage(hasRit2 ? 'rit_plus_one' : 'rit')} style={styles.HandTypeIcon} contentFit={'contain'} />}
            {(splashDetails?.splashDropAmount || isBombPot) && roundName === 'Preflop'
              ? (
                <>
                  {splashDetails?.splashDropAmount
                    ? (
                      <CustomView style={styles.SplashInfoIcon}>
                        <CustomFastText
                          style={[styles.SplashInfoIconText, styles.SplashInfoIconTitle]}
                        >{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                        <CustomFastText style={styles.SplashInfoIconText}>{splashDetails?.splashDropAmount}</CustomFastText>
                      </CustomView>
                    )
                    : null}
                  {isBombPot
                    ? (
                      <CustomView style={styles.BombPotInfoContainer}>
                        <CustomImage source={getImage('bomb_pot_icon')} contentFit={'contain'} style={styles.BombPotIcon} />
                        <CustomView>
                          <CustomFastText style={styles.BombPotText}>Bomb Pot</CustomFastText>
                          <CustomFastText style={styles.BombPotAmount}>{`${ante}BB Ante`}</CustomFastText>
                        </CustomView>
                      </CustomView>
                    )
                    : null}
                </>

              )
              : null}
          </CustomView>

        </CustomView>
        {communityCards?.length && roundName !== 'Preflop'
          ? <CustomView style={isDoubleBoard ? styles.CardsContainer : {}}>
            <CustomView style={styles.ItemHeaderCardContainer}>
              {communityCards?.map(
                (card, index) =>
                  FrontCardCount[roundName] > index && (
                    <IconCard
                      key={`${card}-${index}`}
                      deckType={card !== 'CB' ? frontCardType : backCardType}
                      cardType={card as CardType}
                      // style={styles.CardIcon}
                      style={[styles.CardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}
                    />
                  )
              )}
            </CustomView>
            {communityCardsSecondBoard?.length
              ? (
                <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsSecondBoard.map(
                    (card, index) =>
                      FrontCardCount[roundName] > index && (
                        <IconCard
                          key={`${card}-${index}`}
                          cardType={card as CardType}
                          deckType={card !== 'CB' ? frontCardType : backCardType}
                          style={[styles.CardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}
                        />
                      )
                  )}
                </CustomView>
              )
              : null}
            {communityCardsThirdBoard?.length
              ? (
                <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsThirdBoard.map(
                    (card, index) =>
                      FrontCardCount[roundName] > index && (
                        <IconCard
                          key={`${card}-${index}`}
                          deckType={card !== 'CB' ? frontCardType : backCardType}
                          cardType={card as CardType}
                          style={[styles.CardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}
                        />
                      )
                  )}
                </CustomView>
              )
              : null}
          </CustomView>
          : null}
      </CustomView>
      <CustomView style={styles.RoundInfoContainer}>
        {data.map((infoRow, indexRow) => {
          const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
          const isSelf = infoRow.username === store.AuthStore.userNickname
          if (infoRow.userAction === 'ANTE') {
            return null
          }
          return (
            <CustomView key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
              <CustomView style={styles.PlayerInfo}>
                <CustomView style={[styles.EventContainer, styles.GreyBackground]}>
                  <CustomFastText style={styles.EventText}>{playerActionText(infoRow.userPosition)}</CustomFastText>
                </CustomView>
                <CustomFastText numberOfLines={1} style={[styles.ItemText, isSelf && styles.ItemSelfRoundText]}>
                  {infoRow.username}
                </CustomFastText>
              </CustomView>
              <CustomView style={styles.UserAction}>
                <CustomView style={[styles.EventContainer, styles.ActionText, { backgroundColor }]}>
                  <CustomFastText style={[styles.EventText, { color }]}>{playerActionText(infoRow.userAction)}</CustomFastText>
                </CustomView>
                <CustomFastText style={styles.Amount}>
                  {`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`}{' '}
                  {Number(infoRow.amount) === 0 ? '' : `(${PokerGameUtils.getFormattedGameBalance(infoRow.amount, bigBlind, true)})`}
                </CustomFastText>
              </CustomView>
            </CustomView>
          )
        })}
      </CustomView>
    </CustomView>
  )
}

export default DetailItem

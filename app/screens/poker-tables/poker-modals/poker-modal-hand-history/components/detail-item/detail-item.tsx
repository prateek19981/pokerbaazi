import { CardType, DeckType, getImage } from '@assets'
import { CustomView, CustomFastText, CustomImage, IconCard } from '@components'
import { convertNumberToCommasKLC } from '@services'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import React, { FC } from 'react'
import { EVCashoutTag } from '../hand-summary/hand-summary'
import { getActionColorTheme, playerActionText } from '@utils'
import { PokerTableType, useStores } from '@models'
import { styles } from '../hand-detail/hand-detail.style'

export const FrontCardCount = {
  Preflop: 0,
  Flop: 3,
  Turn: 4,
  River: 5
}

interface IBoardCardsProps {
  boardCards: CardType[]
  roundName: string
  frontCardType: DeckType
  backCardType: DeckType
}

export const BoardCards: FC<IBoardCardsProps> = (props) => {
  const { boardCards, roundName, frontCardType, backCardType } = props
  if (!boardCards?.length) {
    return null
  }
  return (
    <CustomView style={styles.ItemHeaderCardContainer}>
      {boardCards.map((card, index) => {
        if (FrontCardCount[roundName] > index) {
          return (
            <IconCard
              key={`${card}-${index}`}
              deckType={card !== 'CB' ? frontCardType : backCardType}
              cardType={card as CardType}
              style={[
                styles.CardIcon,
                // [1, 2].includes(index) && styles.NextCardBack,
                [3, 4].includes(index) && styles.LastCardsMargin
              ]}
            />
          )
        }
        return null
      })}
    </CustomView>
  )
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
  splashDetails: { splashDropAmount?: number; isMegaSplash?: boolean; splashSharedAmount: number }
  ante: number
  bigBlind: number
  isBombPot?: boolean
  numberOfPlayers: number
  lastRound?: any
  index: number
  hasRit2: boolean
}

export const DetailItem: FC<DetailItemProps> = ({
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
  index,
  numberOfPlayers
}) => {
  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType

  const hasValidActions: boolean = data?.filter((infoRow) => infoRow?.userAction !== 'ANTE' && infoRow?.userAction)?.length > 0

  return (
    <CustomView key={`tp-s${roundName}-${index}`} style={styles.TurnsContainer}>
      <CustomView style={styles.ItemHeader}>
        <CustomView style={styles.ItemHeaderContainer}>
          <CustomFastText style={styles.ItemHeaderText}>{roundName}</CustomFastText>
          {totalEVChop && roundName.toLowerCase() === lastRound[0].toLowerCase() ? <EVCashoutTag style={styles.EVCashoutTag} /> : null}
        </CustomView>
        <CustomView style={styles.FeatureContainer}>
          <CustomView style={styles.FeatureInnerContainer}>
            <CustomView style={styles.HandTypeContainer}>
              {!table.c?.gameState?.ngeGameConfig?.isRit && !!(hasRit2 || (!isDoubleBoard && communityCardsSecondBoard.length)) && (
                <CustomImage source={getImage(hasRit2 ? 'rit_plus_one' : 'rit')} style={styles.HandTypeIcon} contentFit={'contain'} />
              )}
              {(splashDetails?.splashDropAmount || isBombPot) && roundName === 'Preflop'
                ? (
                  <>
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
                    {isBombPot
                      ? (
                        <CustomView style={styles.BombPotInfoContainer}>
                          <CustomImage source={getImage('bomb_pot_icon')} contentFit={'contain'} style={styles.BombPotIcon} />
                          <CustomView>
                            <CustomFastText style={styles.BombPotText}>Bomb Pot</CustomFastText>
                            <CustomFastText style={styles.BombPotAmount}>
                              {`${ante}`}
                              <CustomFastText style={[styles.BombPotAmount, styles.BombPotAmountBB]}>
                                {'BB'}
                              </CustomFastText>
                              <CustomFastText style={styles.BombPotAmount}>
                                {' Ante'}
                              </CustomFastText>
                            </CustomFastText>
                          </CustomView>
                        </CustomView>
                      )
                      : null}
                  </>
                )
                : null}
            </CustomView>
            {splashDetails?.splashSharedAmount && roundName === 'Preflop'
              ? (
                <CustomFastText style={styles.SharedBonusText}>
                  {`${convertNumberToCommasKLC(splashDetails.splashSharedAmount, true, false, false)} Splash divided among ${numberOfPlayers} players`}
                </CustomFastText>
              )
              : null}
          </CustomView>
        </CustomView>
        {communityCards?.length && roundName !== 'Preflop'
          ? (
            <CustomView style={isDoubleBoard ? styles.CardsContainer : {}}>
              <BoardCards backCardType={backCardType} frontCardType={frontCardType} roundName={roundName} boardCards={communityCards} />
              <BoardCards backCardType={backCardType} frontCardType={frontCardType} roundName={roundName} boardCards={communityCardsSecondBoard} />
              <BoardCards backCardType={backCardType} frontCardType={frontCardType} roundName={roundName} boardCards={communityCardsThirdBoard} />
            </CustomView>
          )
          : null
        }
      </CustomView>
      {!hasValidActions
        ? null
        : (
          <CustomView style={styles.RoundInfoContainer}>
            {data.map((infoRow, indexRow) => {
              if (infoRow.userAction === 'ANTE' || !infoRow.userAction) {
                return null
              }
              const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
              const isSelf = infoRow.username === store.AuthStore.userNickname
              return (
                <CustomView key={`itemRow${indexRow}`} style={[styles.ItemInfoRow, infoRow.isFolded ? styles.ItemInfoRowFaded : {}]}>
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
        )
      }
    </CustomView>
  )
}

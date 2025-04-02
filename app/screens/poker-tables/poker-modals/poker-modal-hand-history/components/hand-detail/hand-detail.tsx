import React, { memo, ReactElement, JSX } from 'react'
import { CustomFastText, CustomImage, CustomImageBackground, CustomView, IconCard } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'

import { styles } from './hand-detail.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'
import { getImage } from '@assets'
import { HandRank, HandSplashDetails, ThemeColor } from '../../../../poker-table-main/poker-table-main-state.props'

const getActionColorTheme = (action: string): ThemeColor => {
  switch (action) {
    case 'FOLD': return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'BET': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'RAISE': return { backgroundColor: colors.palette.orangeD3, color: colors.palette.white }
    case 'CALL': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'CHECK': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'ALL IN': return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'SB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'BB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default: return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}

const RoundNameText = {
  'preFlop': 'Preflop',
  'flop': 'Flop',
  'turn': 'Turn',
  'river': 'River'
}

const FrontCardCount = {
  'preFlop': 0,
  'flop': 3,
  'turn': 4,
  'river': 5
}

const playerActionText = (action: string): string => {
  switch (action) {
    case 'SB': return 'SB'
    case 'BB': return 'BB'
    case 'CALL': return 'Call'
    case 'FOLD': return 'Fold'
    case 'CHECK': return 'Check'
    case 'OTHER': return 'Other'
    case 'RAISE': return 'Raise'
    case 'ALL IN': return 'All in'
    case 'POSTBB': return 'Post BB'
    case 'STRADDLE': return 'Straddle'
    default: return action
  }
}

export interface HandDetailProps {
  data?: PokerModalHandHistoryDataRef
  handIndex?: number
  showEvChop?: boolean
}

const HoleCards = ({ holeCards, backCardType, frontCardType }): JSX.Element => {
  const cards: ReactElement[] = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} deckType={holeCards[i] === 'CB' ? backCardType : frontCardType} cardType={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15 }]} />)
  }
  return (
    <CustomView style={styles.HoleCardsContainer} >
      {cards}
    </CustomView>
  )
}

export const HandDetail = memo((props: HandDetailProps) => {
  const { data, handIndex = 0 } = props
  const store = useStores()
  const { roundDetails = {}, communityCards = [], playerDetails = [], hasRit2, communityCardsRIT = [], communityCardsDoubleBoard = [], communityCardsThirdBoard = [], totalPot = 0, ante = 0, isBombPot, isDoubleBoard, bigBlind = data?.gameBigBlind || 1, showEvChop = true, totalEVChop = 0, splashDetails = {} as HandSplashDetails } = data?.handHistory?.[handIndex] || { }

  const roundDetailsMap = Object.entries(roundDetails) as Array<any>
  const lastRound = roundDetailsMap.findLast(([_, roundInfo]) => roundInfo.length !== 0)
  const communityCardsSecondBoard = isDoubleBoard ? communityCardsDoubleBoard : communityCardsRIT

  const table = store.PokerTables.activeTable as PokerTableType
  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme || {}

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollViewContentContainer} showsVerticalScrollIndicator={false}>
      {roundDetailsMap.map(([roundName, roundInfo]) => {
        if (!roundInfo || roundInfo.length === 0) return null
        const isLastRound = roundName === lastRound[0]
        return (
          <CustomView key={roundName}>
            <CustomView style={styles.ItemHeader}>
              <CustomView style={styles.RoundContainer}>
                <CustomFastText style={styles.ItemHeaderText}>{RoundNameText[roundName]}</CustomFastText>
                {!table.c?.gameState?.ngeGameConfig?.isRit && !!(hasRit2 || communityCardsRIT.length) && isLastRound && <CustomImage source={getImage(hasRit2 ? 'rit_plus_one' : 'rit')} style={styles.HandTypeIcon} contentFit={'contain'} />}
              </CustomView>
              <CustomView style={isDoubleBoard && styles.CardsContainer}>
                <CustomView style={styles.ItemHeaderCardContainer}>
                  {communityCards.map((card, index) => (
                    FrontCardCount[roundName] > index && <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  ))}
                </CustomView>
                {isDoubleBoard
                  ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                    {communityCardsDoubleBoard.map((card, index) => (
                      FrontCardCount[roundName] > index && <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                    ))}
                  </CustomView>
                  : null}
              </CustomView>
              {showEvChop && totalEVChop !== 0 && isLastRound && <CustomImageBackground source={images.image_ev_used_bg} style={styles.RoundsEVBorder} resizeMode={'contain'}><CustomFastText style={styles.EVText}>EV Used</CustomFastText></CustomImageBackground>}
              {(splashDetails?.splashDropAmount || isBombPot) && Object.keys(RoundNameText)[0] === roundName
                ? <CustomView style={styles.HandTypeContainer}>
                  {splashDetails?.splashDropAmount
                    ? <CustomView style={styles.SplashInfoIcon}>
                      <CustomFastText style={[styles.SplashInfoIconText, styles.SplashInfoIconTitle]}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                      <CustomFastText style={styles.SplashInfoIconText}>{splashDetails?.splashDropAmount}</CustomFastText>
                    </CustomView>
                    : null}
                  {isBombPot
                    ? (
                      <CustomView style={styles.BombPotInfoContainer}>
                        <CustomImage source={getImage('bomb_pot_bomb_icon')} contentFit={'contain'} style={styles.BombPotIcon} />
                        <CustomView style={styles.BombPotTextContainer}>
                          <CustomFastText style={styles.BombPotText}>Bomb Pot</CustomFastText>
                          <CustomFastText style={styles.BombPotAmount}>{`${ante / bigBlind}BB Ante`}</CustomFastText>
                        </CustomView>
                      </CustomView>
                    )
                    : null}
                </CustomView>
                : null}
            </CustomView>
            {roundInfo.map((infoRow, indexRow) => {
              const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
              const isSelf = infoRow.username === store.AuthStore.userNickname
              if (infoRow.userAction === 'ANTE') {
                return null
              }
              const isLast = indexRow === roundInfo.length - 1
              return (
                <CustomView key={`itemRow${indexRow}`} style={[styles.ItemInfoRow, isLast && styles.LastItemInfoRow]}>
                  <CustomFastText style={styles.EventText}>{infoRow.userPosition}</CustomFastText>
                  <CustomView style={styles.InfoRowRightBox}>
                    <CustomView style={styles.PlayerEventInfo} >
                      <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfRoundText : styles.ItemText} >{infoRow.username}</CustomFastText>
                      <CustomFastText style={[styles.EventText, { backgroundColor, color }]}>{playerActionText(infoRow.userAction)}</CustomFastText>
                    </CustomView>
                    <CustomFastText style={styles.ItemText} >{`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`} {Number(infoRow.amount) === 0 ? '' : `(${PokerGameUtils.getFormattedGameBalance(infoRow.amount, bigBlind, true)})`}</CustomFastText>
                  </CustomView>
                </CustomView>
              )
            })}

          </CustomView>
        )
      })}
      <CustomView style={styles.EVDetailContainer}>
        {showEvChop && totalEVChop !== 0 && playerDetails.map((item) => {
          const isSelf = item.username === store.AuthStore.userNickname
          if (item.evChopDetails?.amountWon === 0) {
            return null
          }
          return (
            <CustomImageBackground source={images.image_ev_line_bg} key={item.username} style={styles.EVContainer} contentFit={'contain'}>
              <CustomView style={styles.EVUserRow}>
                <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomFastText>
                <CustomFastText style={styles.EVPointText}>
                  {convertNumberToCommasKLC(item.evChopDetails?.amountWon || 0, true, false, (item.evChopDetails?.amountWon || 0) >= 100)} ({PokerGameUtils.getFormattedGameBalance(item.evChopDetails?.amountWon || 0, bigBlind, true)})
                </CustomFastText>
              </CustomView>
              <CustomView style={styles.EVStatsRow}>
                <CustomFastText style={styles.EVStatsText}>Pot: </CustomFastText>
                <CustomFastText style={styles.EVStatsBoldText}>{item.evChopDetails?.potAmount || 0}</CustomFastText>
                <CustomFastText style={styles.EVStatsDivider}>  |  </CustomFastText>
                <CustomFastText style={styles.EVStatsText}>Equity: </CustomFastText>
                <CustomFastText style={styles.EVStatsBoldText}>{item.evChopDetails?.equity || 0}%</CustomFastText>
              </CustomView>
            </CustomImageBackground>
          )
        })}
      </CustomView>
      <CustomView style={styles.ItemShowdownHeader}>
        <CustomView style={styles.SummaryItemHeader}>
          <CustomFastText style={styles.ItemHeaderText}>Summary</CustomFastText>
        </CustomView>
        {playerDetails.length > 0 && (
          <CustomView style={styles.HeaderContainer}>
            <CustomView style={styles.LeftHeaderBox} >
              <CustomFastText numberOfLines={1} style={styles.ItemTextCommunityCards}>Community Cards</CustomFastText>
              <CustomView style={styles.CommunityCardContainer}>
                {communityCards.map((card, index) =>
                  <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
                )}
              </CustomView>
              {communityCardsSecondBoard.length
                ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsSecondBoard.map((card, index) =>
                    communityCards.find(item => item === card && card !== 'CB')
                      ? <CustomView key={index} style={styles.cardIcon}/>
                      : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
                  )}
                </CustomView>
                : null}
              {communityCardsThirdBoard.length
                ? <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsThirdBoard.map((card, index) =>
                    communityCards.find(item => item === card && card !== 'CB')
                      ? <CustomView key={index} style={styles.cardIcon}/>
                      : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
                  )}
                </CustomView>
                : null}
            </CustomView>
            <CustomView style={styles.RightHeaderBox}>
              <CustomFastText style={styles.PotAmountText}>{convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})</CustomFastText>
              <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
            </CustomView>
          </CustomView>
        )}
        {playerDetails.map((item) => {
          const isSelf = item.username === store.AuthStore.userNickname
          return (
            <CustomView key={item.username} style={styles.ItemContainer}>
              <CustomView style={styles.Item}>
                <CustomView>
                  <CustomView style={styles.PlayerNameContainer}>
                    <CustomFastText style={styles.PositionText}>{item.userPosition}</CustomFastText>
                    <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomFastText>
                  </CustomView>
                  <HoleCards holeCards={item.holeCards} frontCardType={frontCardType} backCardType={backCardType} />
                </CustomView>
                <CustomView style={styles.ItemRightBox}>
                  {item?.evChopDetails?.isAvailed && <CustomImageBackground source={images.image_ev_used_bg} style={styles.EVBorder} resizeMode={'contain'}><CustomFastText style={styles.EVText}>EV Used</CustomFastText></CustomImageBackground>}
                  {item?.splashDetails?.splashDropAmount
                    ? <CustomFastText style={styles.SplashTypeText}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                    : <>
                      <CustomFastText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText, item?.evChopDetails?.isAvailed ? {} : styles.MarginTop]}>
                        {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})
                      </CustomFastText>
                      <HandText item={item}/>
                    </>}
                </CustomView>
              </CustomView>
              {item?.splashDetails?.splashDropAmount
                ? <CustomView style={styles.SplashInfoContainer}>
                  <CustomView style={styles.SplashItem}>
                    <CustomFastText style={styles.SplashAmount}>{addCommasToNumber(item?.splashDetails?.splashDropAmount)}</CustomFastText>
                    <CustomFastText style={styles.SplashText}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                  </CustomView>
                  <CustomFastText style={styles.OperatorText}>+</CustomFastText>
                  <CustomView style={styles.SplashItem}>
                    <CustomFastText style={styles.PotAmount}>{addCommasToNumber(item?.splashDetails?.nonSplashAmount)}</CustomFastText>
                    <CustomFastText style={styles.PotText}>Pot</CustomFastText>
                  </CustomView>
                  <CustomFastText style={styles.OperatorText}>=</CustomFastText>
                  <CustomView style={styles.SplashItem}>
                    <CustomFastText style={[styles.WinAmount, item.winningAmount < 0 && styles.RedText]}>
                      {`${item.winningAmount > 0 ? '+' : ''}${convertNumberToCommasKLC(item.winningAmount, true, false, false)}\n(${PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})`}
                    </CustomFastText>
                    {item?.handRank?.map((hand: HandRank, index) => (
                      <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinHandStrength, !hand.isWin && styles.LoseTypeText]}>{hand.rank}</CustomFastText>
                    ))}
                  </CustomView>
                </CustomView>
                : null}
            </CustomView>
          )
        })}
      </CustomView>
    </ScrollView>
  )
})

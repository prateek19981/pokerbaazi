import React, { memo, ReactElement, JSX } from 'react'

import { CustomFastText, CustomImage, CustomImageBackground, CustomView, IconCard } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { PokerTableType, useStores } from '@models'

import { styles } from './hand-summary.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'
import { HandRank, HandSplashDetails } from '../../../../../poker-tables/poker-table-main/poker-table-main-state.props'
import { CardType, DeckType, getImage } from '@assets'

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
    cards.push(<IconCard key={`key${i}`} deckType={holeCards[i] === 'CB' ? backCardType : frontCardType} cardType={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15 }]} />)
  }
  return (
    <CustomView style={styles.HoleCardsContainer}>
      {cards}
    </CustomView>
  )
}

export const HandSummary = memo((props: HandSummaryProps) => {
  const { data, handIndex } = props
  const store = useStores()
  const { communityCards = [], communityCardsRIT = [], communityCardsDoubleBoard = [], hasRit2, communityCardsThirdBoard = [], isBombPot, isDoubleBoard, totalPot = 0, playerDetails = [], splashDetails = {} as HandSplashDetails, bigBlind = data?.gameBigBlind || 1 } = data?.handHistory[handIndex || 0] || { }
  const communityCardsSecondBoard = isDoubleBoard ? communityCardsDoubleBoard : communityCardsRIT

  const table = store.PokerTables.activeTable as PokerTableType

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme || {}

  return (
    <ScrollView style={styles.ScrollView}>
      {playerDetails.length > 0 && (
        <CustomView style={styles.HeaderContainer}>
          <CustomView style={styles.LeftHeaderBox}>
            <CustomView style={styles.CommunityCardsContainer}>
              <CustomFastText numberOfLines={1} style={styles.ItemText}>Community Cards</CustomFastText>
              {!table.c?.gameState?.ngeGameConfig?.isRit && !!(hasRit2 || communityCardsRIT.length) && <CustomImage source={getImage(hasRit2 ? 'rit_plus_one' : 'rit')} style={styles.HandTypeIcon} contentFit={'contain'} />}
            </CustomView>
            <CustomView style={styles.CommunityCardContainer}>
              {communityCards.map((card, index) =>
                <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
              )}
            </CustomView>
            {communityCardsSecondBoard.length
              ? <CustomView style={styles.CommunityCardSecondaryContainer}>
                {communityCardsSecondBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={styles.cardIcon} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
                )}
              </CustomView>
              : null}
            {communityCardsThirdBoard.length
              ? <CustomView style={styles.CommunityCardSecondaryContainer}>
                {communityCardsThirdBoard.map((card, index) =>
                  communityCards.find(item => item === card && card !== 'CB')
                    ? <CustomView key={`${card}-${index}`} style={styles.cardIcon} />
                    : <IconCard key={`${card}-${index}`} deckType={card === 'CB' ? backCardType : frontCardType} cardType={card} style={styles.cardIcon}/>
                )}
              </CustomView>
              : null}
          </CustomView>
          <CustomView style={styles.RightHeaderBox}>
            {isBombPot
              ? (
                <CustomView style={styles.BombPotContainer}>
                  <CustomFastText style={styles.BombPotText}>Bomb Pot</CustomFastText>
                </CustomView>
              )
              : null}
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
                    <CustomFastText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText]}>
                      {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})
                    </CustomFastText>
                    <HandText item={item} />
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
    </ScrollView>
  )
})

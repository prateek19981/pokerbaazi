import React, { memo, ReactElement } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImageBackground, CustomView, IconCard } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './hand-detail.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'

const getActionColorTheme = (action) => {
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

const playerActionText = (action) => {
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

const HoleCards = ({ holeCards }) => {
  const cards: ReactElement[] = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} cardType={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15 }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer} >
      {cards}
    </View>
  )
}

export const HandDetail = memo((props: HandDetailProps) => {
  const { data, handIndex = 0 } = props
  const store = useStores()
  const { roundDetails = {}, communityCards = [], playerDetails = [], communityCardsRIT = [], totalPot = 0, bigBlind = data?.gameBigBlind || 1, showEvChop = true, totalEVChop = 0, splashDetails = {} as any } = data?.handHistory?.[handIndex] || { }
  const roundDetailsMap = Object.entries(roundDetails) as Array<any>
  const lastRound = roundDetailsMap.findLast(([_, roundInfo]) => roundInfo.length !== 0)

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollViewContentContainer} showsVerticalScrollIndicator={false}>
      {roundDetailsMap.map(([roundName, roundInfo]) => {
        if (!roundInfo || roundInfo.length === 0) return null
        return (
          <View key={roundName}>
            <View style={styles.ItemHeader}>
              <CustomFastText style={styles.ItemHeaderText} >{RoundNameText[roundName]}</CustomFastText>

              <View style={styles.ItemHeaderCardContainer}>
                {communityCards.map((card, index) => (
                  FrontCardCount[roundName] > index && <IconCard key={`${card}-${index}`} cardType={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                ))}
              </View>
              {showEvChop && totalEVChop !== 0 && roundName === lastRound[0] && <CustomImageBackground source={images.image_ev_used_bg} style={styles.RoundsEVBorder} resizeMode={'contain'}><CustomFastText style={styles.EVText}>EV Used</CustomFastText></CustomImageBackground>}
              {splashDetails?.splashDropAmount && Object.keys(RoundNameText)[0] === roundName
                ? <CustomView style={styles.SplashInfoIcon}>
                  <CustomFastText style={[styles.SplashInfoIconText, styles.SplashInfoIconTitle]}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                  <CustomFastText style={styles.SplashInfoIconText}>{splashDetails?.splashDropAmount}</CustomFastText>
                </CustomView>
                : null}
            </View>
            {roundInfo.map((infoRow, indexRow) => {
              const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
              const isSelf = infoRow.username === store.AuthStore.userNickname
              if (infoRow.userAction === 'ANTE') {
                return null
              }
              return (
                <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                  <CustomFastText style={styles.EventText}>{infoRow.userPosition}</CustomFastText>
                  <View style={styles.InfoRowRightBox}>
                    <View style={styles.PlayerEventInfo} >
                      <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfRoundText : styles.ItemText} >{infoRow.username}</CustomFastText>
                      <CustomFastText style={[styles.EventText, { backgroundColor, color }]}>{playerActionText(infoRow.userAction)}</CustomFastText>
                    </View>
                    <CustomFastText style={styles.ItemText} >{`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`} {Number(infoRow.amount) === 0 ? '' : `(${PokerGameUtils.getFormattedGameBalance(infoRow.amount, bigBlind, true)})`}</CustomFastText>
                  </View>
                </View>
              )
            })}

          </View>
        )
      })}
      <View style={styles.EVDetailContainer}>
        {showEvChop && totalEVChop !== 0 && playerDetails.map((item) => {
          const isSelf = item.username === store.AuthStore.userNickname
          if (item.evChopDetails?.amountWon === 0) {
            return null
          }
          return (
            <CustomImageBackground source={images.image_ev_line_bg} key={item.username} style={styles.EVContainer} contentFit={'contain'}>
              <View style={styles.EVUserRow}>
                <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomFastText>
                <CustomFastText style={styles.EVPointText}>
                  {convertNumberToCommasKLC(item.evChopDetails?.amountWon || 0, true, false, (item.evChopDetails?.amountWon || 0) >= 100)} ({PokerGameUtils.getFormattedGameBalance(item.evChopDetails?.amountWon || 0, bigBlind, true)})
                </CustomFastText>
              </View>
              <View style={styles.EVStatsRow}>
                <CustomFastText style={styles.EVStatsText}>Pot: </CustomFastText>
                <CustomFastText style={styles.EVStatsBoldText}>{item.evChopDetails?.potAmount || 0}</CustomFastText>
                <CustomFastText style={styles.EVStatsDivider}>  |  </CustomFastText>
                <CustomFastText style={styles.EVStatsText}>Equity: </CustomFastText>
                <CustomFastText style={styles.EVStatsBoldText}>{item.evChopDetails?.equity || 0}%</CustomFastText>
              </View>
            </CustomImageBackground>
          )
        })}
      </View>
      <View style={styles.ItemShowdownHeader}>
        <View style={styles.SummaryItemHeader}>
          <CustomFastText style={styles.ItemHeaderText}>Summary</CustomFastText>
        </View>
        {playerDetails.length > 0 && (
          <View style={styles.HeaderContainer}>
            <View style={styles.LeftHeaderBox} >
              <CustomFastText numberOfLines={1} style={styles.ItemTextCommunityCards}>Community Cards</CustomFastText>

              <View style={styles.CommunityCardContainer}>
                {communityCards.map((card, index) =>
                  <IconCard key={`${card}-${index}`} cardType={card} style={styles.cardIcon}/>
                )}
              </View>
              <View style={styles.CommunityCardRITContainer}>
                {communityCardsRIT && communityCardsRIT.map((card, index) =>
                  communityCards.find(item => item === card)
                    ? <View key={index} style={styles.cardIcon}/>
                    : <IconCard key={`${card}-${index}`} cardType={card} style={[styles.cardIcon, styles.RITCard]}/>
                )}
              </View>
            </View>
            <View style={styles.RightHeaderBox}>
              <CustomFastText style={styles.PotAmountText}>{convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})</CustomFastText>
              <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
            </View>
          </View>
        )}
        {playerDetails.map((item) => {
          const isSelf = item.username === store.AuthStore.userNickname
          return (
            <View key={item.username} style={styles.ItemContainer}>
              <View style={styles.Item}>
                <View>
                  <View style={styles.PlayerNameContainer}>
                    <CustomFastText style={styles.PositionText}>{item.userPosition}</CustomFastText>
                    <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomFastText>
                  </View>
                  <HoleCards holeCards={item.holeCards}/>
                </View>
                <View style={styles.ItemRightBox}>
                  {item?.evChopDetails?.isAvailed && <CustomImageBackground source={images.image_ev_used_bg} style={styles.EVBorder} resizeMode={'contain'}><CustomFastText style={styles.EVText}>EV Used</CustomFastText></CustomImageBackground>}
                  {item?.splashDetails?.splashDropAmount
                    ? <CustomFastText style={styles.SplashTypeText}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                    : <>
                      <CustomFastText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText, item?.evChopDetails?.isAvailed ? {} : styles.MarginTop]}>
                        {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})
                      </CustomFastText>
                      <HandText item={item}/>
                    </>}
                </View>
              </View>
              {item?.splashDetails?.splashDropAmount
                ? <View style={styles.SplashInfoContainer}>
                  <View style={styles.SplashItem}>
                    <CustomFastText style={styles.SplashAmount}>{addCommasToNumber(item?.splashDetails?.splashDropAmount)}</CustomFastText>
                    <CustomFastText style={styles.SplashText}>{`${splashDetails?.isMegaSplash ? 'Mega ' : ''}Splash`}</CustomFastText>
                  </View>
                  <CustomFastText style={styles.OperatorText}>+</CustomFastText>
                  <View style={styles.SplashItem}>
                    <CustomFastText style={styles.PotAmount}>{addCommasToNumber(item?.splashDetails?.nonSplashAmount)}</CustomFastText>
                    <CustomFastText style={styles.PotText}>Pot</CustomFastText>
                  </View>
                  <CustomFastText style={styles.OperatorText}>=</CustomFastText>
                  <View style={styles.SplashItem}>
                    <CustomFastText style={[styles.WinAmount, item.winningAmount < 0 && styles.RedText]}>
                      {`${item.winningAmount > 0 ? '+' : ''}${convertNumberToCommasKLC(item.winningAmount, true, false, false)}\n(${PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})`}
                    </CustomFastText>
                    {item?.handRank?.map((hand: any, index) => (
                      <CustomFastText key={`${hand.rank}-${index}`} style={[styles.WinHandStrength, !hand.isWin && styles.LoseTypeText]}>{hand.rank}</CustomFastText>
                    ))}
                  </View>
                </View>
                : null}
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
})

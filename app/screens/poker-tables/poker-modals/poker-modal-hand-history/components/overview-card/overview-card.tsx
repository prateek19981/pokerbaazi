import React, { JSX, ReactElement, Ref } from 'react'
import { useStores } from '@models'
import { CustomView, CustomFastText, IconCard, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC } from '@services'
import { HandSplashDetails, PokerTableHandHistoryPlayerDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { styles } from '../hand-detail/hand-detail.style'
import { CardType, DeckType, SVGS } from '@assets'
import Animated, {
  useSharedValue,
  useDerivedValue,
  withTiming,
  useAnimatedRef,
  useAnimatedStyle,
  runOnUI,
  measure
} from 'react-native-reanimated'
import { playerActionText } from '@utils'
import { EVCashoutTag, SplashTag } from '../hand-summary/hand-summary'
import { HandText } from '../hand-text/hand-text'
import { ViewStyle } from 'react-native'
import { getStyles } from '../hand-summary/hand-summary'
import { StyleType } from '../../poker-modal-hand-history.props'

interface PlayerSplashDetailsInterface {
  splashDropAmount: number
  splashCollectionAmount: number
  nonSplashAmount: number
  isEvChopSplash: boolean
}

interface PotDetailsComponentInterface {
  splashDropAmount: number
  equity: {
    potId: number
    equityPotDetails: {
      potAmount: number
      equityPercentage: number
    }
    evAmountWon: number
  }[]
  potDetailsListRef: Ref<Animated.View>
  evBigBlind: number
  isEvChopSplash: boolean
  playerSplashDetails: PlayerSplashDetailsInterface
  splashContestedAmount: number
}

interface PlayerDetailsInterface {
  item: PokerTableHandHistoryPlayerDetails
  isSelf: boolean
  splashInfo: HandSplashDetails
  frontCardInfo: DeckType
  backCardInfo: DeckType
  potBigBlind: number
  totalEVChop: number
}

interface HoleCardsProp {
  holeCards: CardType[]
  style: ViewStyle
  frontCardType: DeckType
  backCardType: DeckType
}

const HoleCards = ({ holeCards, style, frontCardType, backCardType }: HoleCardsProp): JSX.Element => {
  const cards: ReactElement[] = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} deckType={holeCards[i] !== 'CB' ? frontCardType : backCardType} cardType={holeCards[i]} style={getStyles(i, StyleType.IMAGE)} />)
  }
  return <CustomView style={[styles.HoleCardsContainer, style]}>{cards}</CustomView>
}

const OverViewCard: React.FC<{
  playerDetails: PokerTableHandHistoryPlayerDetails[]
  totalPot: number
  communityCards: CardType[]
  communityCardsSecondBoard: CardType[]
  communityCardsThirdBoard: CardType[]
  splashDetails: any
  frontCardType: DeckType
  backCardType: DeckType
  bigBlind: number
  totalEVChop: number
  roundDetailsMap: any
  componentIndex: number
}> = ({
  playerDetails,
  totalPot,
  communityCards,
  communityCardsSecondBoard,
  communityCardsThirdBoard = [],
  splashDetails,
  frontCardType,
  backCardType,
  bigBlind,
  totalEVChop,
  componentIndex
}) => {
  const store = useStores()
  const hitSlop = { top: 10, bottom: 10, left: 10, right: 10 }

  const PotDetailsComponent = ({
    splashDropAmount,
    equity,
    potDetailsListRef,
    evBigBlind,
    isEvChopSplash,
    playerSplashDetails,
    splashContestedAmount
  }: PotDetailsComponentInterface): JSX.Element => (
    <Animated.View style={styles.EVExpandedContainer} ref={potDetailsListRef} key={Math.random()}>
      {equity.map((potItem, potIndex) => {
        const { equityPotDetails, evAmountWon } = potItem || {}
        const { potAmount } = equityPotDetails || {}

        const evTotalAmount = potIndex === 0 && splashDropAmount ? (potAmount || 0) + splashDropAmount : potAmount || 0

        const winningAmount =
          potIndex === 0 && isEvChopSplash ? (evAmountWon || 0) + (playerSplashDetails?.splashDropAmount || 0) : evAmountWon || 0
        return (
          <CustomView key={potIndex} style={[styles.EVPotRowContainer, potIndex !== equity?.length - 1 ? styles.EVPotRowBottomBorder : {}]}>
            <CustomView style={styles.EVStatsRow}>
              <CustomView style={styles.EVPotRowContent}>
                <CustomFastText
                  style={styles.EVStatsText}
                >{`Pot ${potIndex + 1} : ${convertNumberToCommasKLC(evTotalAmount, true, false, false)} | `}</CustomFastText>
                <CustomFastText style={styles.EVStatsText}>Equity: </CustomFastText>
                <CustomFastText style={styles.EVStatsBoldText}>{potItem?.equityPotDetails?.equityPercentage}%</CustomFastText>
              </CustomView>
              <CustomFastText
                style={styles.EVPotAmountText}
              >{`${convertNumberToCommasKLC(winningAmount, true, false, false)}(${PokerGameUtils.getFormattedGameBalance(winningAmount, evBigBlind, true)})`}</CustomFastText>
            </CustomView>
            {splashContestedAmount && potIndex === 0
              ? (
                <CustomFastText
                  style={styles.SplashEvInfoText}
                >{`(Includes a splash of ${convertNumberToCommasKLC(splashContestedAmount ?? 0, true, false, false)})`}</CustomFastText>
              )
              : null}
          </CustomView>
        )
      })}
    </Animated.View>
  )

  const PlayerDetails = ({ item, isSelf, splashInfo, frontCardInfo, backCardInfo, potBigBlind }: PlayerDetailsInterface): JSX.Element => {
    const potDetailsOpen = useSharedValue<boolean>(false)
    const dropDownButtonAnimatedValue = useDerivedValue(() => (potDetailsOpen.value ? withTiming(1) : withTiming(0)))
    const potDetailsAnimatedHeight = useSharedValue<number>(0)
    const potDetailsListRef = useAnimatedRef<Animated.View>()
    const dropDownButtonAnimatedStyles = useAnimatedStyle(() => ({
      transform: [{ rotate: `${dropDownButtonAnimatedValue.value * 180}deg` }]
    }))

    const potDetailsHeightAnimatedStyles = useAnimatedStyle(() => ({
      height: withTiming(potDetailsAnimatedHeight.value),
      overflow: 'hidden'
    }))

    const onDropDownButtonPress = (): void => {
      if (potDetailsAnimatedHeight.value === 0) {
        runOnUI(() => {
          'worklet'
          potDetailsAnimatedHeight.value = withTiming(measure(potDetailsListRef)!.height * 1.07)
        })()
      } else {
        potDetailsAnimatedHeight.value = withTiming(0)
      }
      potDetailsOpen.value = !potDetailsOpen.value
    }

    const contestedAmount = (splashInfo?.splashDropAmount ?? 0) - (splashInfo?.splashSharedAmount ?? 0)

    return (
      <CustomView key={item.username} style={styles.ItemContainer}>
        <CustomView style={styles.Item}>
          <CustomView style={styles.PlayerItemHeader}>
            <CustomView>
              <CustomView style={[styles.EventContainer, styles.GreyBackground]}>
                <CustomFastText style={styles.EventText}>{playerActionText(item.userPosition)}</CustomFastText>
              </CustomView>
              <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>
                {item.username}
              </CustomFastText>
              <HoleCards
                holeCards={item.holeCards}
                frontCardType={frontCardInfo as DeckType}
                backCardType={backCardInfo as DeckType}
                style={{}}
              />
            </CustomView>
          </CustomView>
          <CustomView style={styles.PlayerItemBottom}>
            <CustomView style={styles.PlayerItemWinningAmountContainer}>
              <CustomView style={styles.PlayerDetailsTagsContainer}>
                {item?.evChopDetails?.isAvailed ? <EVCashoutTag /> : null}
                {item?.splashDetails?.splashContestedAmount
                  ? (
                    <SplashTag isMegaSplash={splashInfo?.isMegaSplash} />
                  )
                  : null}
              </CustomView>
              <CustomView style={styles.WinningsAmountAndDropdownContainer}>
                <CustomFastText style={[styles.PointText, item?.winningAmount < 0 ? styles.RedText : styles.GreenText]}>
                  {`${item?.winningAmount > 0 ? '+' : ''}`}
                  {convertNumberToCommasKLC(item?.winningAmount, true, false, false)} (
                  {PokerGameUtils.getFormattedGameBalance(item?.winningAmount, bigBlind, true)})
                </CustomFastText>
                {item.evChopDetails?.evChopDetails?.length
                  ? (
                    <CustomTouchableOpacity onPress={onDropDownButtonPress} style={styles.DropdownButton} hitSlop={hitSlop}>
                      <Animated.View style={dropDownButtonAnimatedStyles}>
                        <SVGS.ArrowDownWhite />
                      </Animated.View>
                    </CustomTouchableOpacity>
                  )
                  : null}
              </CustomView>
              {!item?.evChopDetails?.isAvailed && item?.splashDetails?.splashContestedAmount
                ? (
                  <CustomFastText
                    style={styles.SplashInfoText}
                  >{`(Includes a splash of ${convertNumberToCommasKLC(item.splashDetails.splashContestedAmount, true, false, false)})`}</CustomFastText>
                )
                : null}
              <HandText item={item} />
            </CustomView>
          </CustomView>
        </CustomView>
        {
          item.evChopDetails?.evChopDetails
            ? (
              <Animated.View style={potDetailsHeightAnimatedStyles}>
                <PotDetailsComponent
                  splashDropAmount={splashInfo?.splashDropAmount ?? 0}
                  splashContestedAmount={contestedAmount}
                  playerSplashDetails={
                    item?.splashDetails ?? { splashDropAmount: 0, splashCollectionAmount: 0, nonSplashAmount: 0, isEvChopSplash: false }
                  }
                  equity={item.evChopDetails.evChopDetails}
                  isEvChopSplash={item?.splashDetails?.isEvChopSplash ?? false}
                  potDetailsListRef={potDetailsListRef}
                  evBigBlind={potBigBlind}
                />
              </Animated.View>
            )
            : null
        }
      </CustomView>
    )
  }
  return (
    <CustomView style={styles.ItemShowdownHeader} key={componentIndex}>
      {playerDetails.length > 0 && (
        <CustomView style={styles.HeaderContainer}>
          <CustomFastText numberOfLines={1} style={styles.ItemTextCommunityCards}>
            Overview
          </CustomFastText>
          <CustomView>
            <CustomView style={styles.CommunityCardContainer}>
              {communityCards.map((card, index) => (
                <IconCard key={`${card}-${index}`} deckType={card !== 'CB' ? frontCardType : backCardType} cardType={card as CardType} style={getStyles(index, StyleType.IMAGE)} />
              ))}
            </CustomView>
            {communityCardsSecondBoard.length
              ? (
                <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsSecondBoard.map((card, index) =>
                    communityCards.find((item) => item === card && card !== 'CB')
                      ? (
                        <CustomView key={index} style={getStyles(index, StyleType.VIEW)} />
                      )
                      : (
                        <IconCard key={`${card}-${index}`} deckType={card !== 'CB' ? frontCardType : backCardType} cardType={card as CardType} style={getStyles(index, StyleType.IMAGE)} />
                      )
                  )}
                </CustomView>
              )
              : null}
            {communityCardsThirdBoard.length
              ? (
                <CustomView style={styles.CommunityCardSecondBoardContainer}>
                  {communityCardsThirdBoard.map((card, index) =>
                    communityCards.find((item) => item === card && card !== 'CB')
                      ? (
                        <CustomView key={index} style={getStyles(index, StyleType.VIEW)} />
                      )
                      : (
                        <IconCard key={`${card}-${index}`} deckType={card !== 'CB' ? frontCardType : backCardType} cardType={card as CardType} style={getStyles(index, StyleType.IMAGE)} />
                      )
                  )}
                </CustomView>
              )
              : null}
          </CustomView>
        </CustomView>
      )}
      <CustomView style={styles.HandHistory}>
        <CustomView style={styles.PotAmountContainer}>
          <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
          <CustomFastText style={styles.PotAmountText}>
            {convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})
          </CustomFastText>
        </CustomView>
        {playerDetails.map((item: PokerTableHandHistoryPlayerDetails, index: number) => {
          const isSelf = item.username === store.AuthStore.userNickname
          return (
            <PlayerDetails
              key={index}
              item={item}
              isSelf={isSelf}
              splashInfo={splashDetails}
              frontCardInfo={frontCardType as DeckType}
              backCardInfo={backCardType as DeckType}
              potBigBlind={bigBlind}
              totalEVChop={totalEVChop}
            />
          )
        })}
      </CustomView>
    </CustomView>
  )
}

export default OverViewCard

import React, { JSX } from 'react'
import { useStores } from '@models'
import Clipboard from '@react-native-clipboard/clipboard'
import { CARD_DIMENSIONS, HAND_HISTORY_HIT_SLOP, MINI_GAME_ID_MAPPING, TOASTER_DATA, TOASTER_OPTIONS } from '@constants'
import {
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DoubleDeckerCard,
  Icon,
  OverlapCardHolder
} from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { HorizontalItemInfo } from '../../../../screens/drawer-hand-history/components/horizontal-item-info'
import { styles } from './hand-item-card.styles'
import { VerticalItemInfo } from '../../../../screens/drawer-hand-history/components/vertical-item-info'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'
import { translate } from '@translate'
import { CardType, getImage } from '@assets'
import { GestureResponderEvent } from 'react-native'

interface IHandItemCard {
  data: {
    handId: string
    startDateTime: string
    playerCards: CardType[]
    tableRit: number
    tableCards: CardType[]
    tableRitCards: CardType[]
    tableRit2Cards: CardType[]
    doubleBoardCards: CardType[]
    winLoss: number
    miniGameType: number
    smallBlind: number
    bigBlind: number
    evAmount: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
    isInteractive: boolean
    evUsed: boolean
  }
  onItemPress?: () => void
  fromMSite?: boolean
  onHandPlayPress: (event: GestureResponderEvent) => void
  showHandPlayIcon: boolean
}

export const EVCashoutTag = ({ fromMSite, evAmount }: { fromMSite: boolean;evAmount: number }): JSX.Element => {
  if (!fromMSite) {
    return (
      <CustomView style={styles.EVCashoutTagContainer}>
        <CustomImage source={getImage('ev_cashout')} style={styles.EVCashoutImage} />
        <CustomFastText style={styles.EVCashoutTitle}>{'EV CASHOUT'}</CustomFastText>
      </CustomView>
    )
  } else {
    return (
      <CustomView style={styles.EVMSiteContainer}>
        <CustomImage source={getImage('ev_cashout')} resizeMode='contain' style={styles.EVMSiteImage} />
        <CustomFastText style={styles.EVMSiteTitle}>{`EV Cashout ₹ ${PokerGameUtils.getFormattedGameBalance(evAmount, 0, false, true, true)}`}</CustomFastText>
      </CustomView>
    )
  }

}

export const HandItemCard = (props: IHandItemCard): JSX.Element => {
  const store = useStores()

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme

  const { data, onItemPress, onHandPlayPress, showHandPlayIcon, fromMSite = false } = props

  const { handId, startDateTime, playerCards, isInteractive, tableCards, tableRitCards, tableRit2Cards, doubleBoardCards, winLoss, bigBlind, splashAmount, megaSplashDropped, bombAnte, isBombPot, evUsed } = data
  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const copyHandId = (): void => {
    Clipboard.setString(handId)
    store.ToasterStore.showSnackbar(TOASTER_DATA, TOASTER_OPTIONS)
  }

  const MainInfoComponent = (): JSX.Element => (
    <CustomView>
      <CustomView style={styles.FlexContainerBetween}>
        <CustomTouchableOpacity style={styles.HandIdContainer} onPress={copyHandId}>
          <CustomFastText style={styles.HandId}>
            Hand Id: {handId} <Icon name="copy-icon" size={11} color={colors.palette.gre7A7} style={styles.CopyIcon} />
          </CustomFastText>
          {isInteractive && (tableRit2Cards.length || tableRitCards.length) && <CustomImage source={getImage(tableRit2Cards.length ? 'rit_plus_one' : 'rit')} style={styles.RitIcon} contentFit={'contain'} />}
        </CustomTouchableOpacity>
        <CustomFastText style={styles.Date}>{formatDate(startDateTime, DATE_FORMAT.DD_MMM_H_MM_A)}</CustomFastText>
      </CustomView>
      <CustomView style={styles.DividerContainer}>
        <CustomView style={styles.DashedDivider} />
      </CustomView>
      <CustomView style={styles.FlexCardsContainer}>
        <CustomView style={styles.CardsView}>
          <CustomView style={{ height: CARD_DIMENSIONS.cardHeight, width: playerCards.length * CARD_DIMENSIONS.cardWidth }}>
            <OverlapCardHolder
              cards={[playerCards]}
              cardHeight={CARD_DIMENSIONS.cardHeight}
              cardWidth={CARD_DIMENSIONS.cardWidth}
              frontCardType={frontCardType}
              backCardType={backCardType}
            />
          </CustomView>
          <CustomFastText style={styles.Label}>My Cards</CustomFastText>
        </CustomView>
        <CustomLinearGradient
          colors={[colors.palette.grey06, colors.palette.grey524, colors.palette.grey06]}
          style={styles.GradientLine}
        />
        <CustomView style={[styles.CardsView, tableRit2Cards.length ? styles.TripleCardsView : doubleBoardCards.length || tableRitCards.length ? styles.DoubleCardsView : null]}>
          <OverlapCardHolder
            cards={[
              tableCards,
              doubleBoardCards.length ? doubleBoardCards : tableRitCards,
              tableRit2Cards.length ? tableRit2Cards : []
            ]}
            cardHeight={CARD_DIMENSIONS.cardHeight}
            cardWidth={CARD_DIMENSIONS.cardWidth}
            isBoardCard={true}
            isDoubleBoard={doubleBoardCards.length > 0}
            frontCardType={frontCardType}
            backCardType={backCardType}
          />
          <CustomFastText style={styles.Label}>{translate('handHistory.boardCards')}</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.DividerContainer}>
        <CustomView style={styles.DashedDivider} />
      </CustomView>
      <CustomView style={styles.FlexContainerBetween}>
        <VerticalItemInfo
          icon={
            isWinningAmountZero
              ? (
                <CustomView style={styles.FlexContainerBetween}>
                  <Icon size={10} name={'profit'} color={colors.palette.gre7A7} />
                  <Icon size={10} name={'loss'} color={colors.palette.gre7A7} />
                </CustomView>
              )
              : (
                <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} />
              )
          }
          information={`${convertNumberToCommasKLC(winLoss, true)}`}
          subInformation={`(${PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})`}
          label="Profit/Loss"
          primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redA80}
          secondaryColor={isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606}
        />
        {showHandPlayIcon && (
          <CustomTouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPress}>
            <Icon name="play-circle" size={16} color={colors.palette.white} />
            <CustomFastText style={styles.ReplayText}>Replay Hand</CustomFastText>
          </CustomTouchableOpacity>
        )}
      </CustomView>
    </CustomView>
  )

  const HeaderComponent = (): JSX.Element | null => {
    const stakes = `${convertNumberToCommasKLC(data?.smallBlind, true)} / ${convertNumberToCommasKLC(data?.bigBlind, true)}`
    if (splashAmount || isBombPot || evUsed) {
      return <CustomView style={styles.HeaderContainer}>
        {
          fromMSite
            ? (
              <>
                <CustomView style={[styles.GameTypeTag, { backgroundColor: MINI_GAME_ID_MAPPING?.[data?.miniGameType]?.color }]}>
                  <CustomText style={styles.GameTypeTagText}>{MINI_GAME_ID_MAPPING?.[data?.miniGameType]?.name}</CustomText>
                </CustomView>

                <HorizontalItemInfo image={images.image_coin} information={stakes} label="Blinds" />

              </>
            )
            : null
        }
        {
          evUsed
            ? (
              <EVCashoutTag fromMSite={fromMSite} evAmount={data?.evAmount}/>
            )
            : null
        }
        {isBombPot
          ? (
            <CustomView style={styles.SplashContainer}>
              <CustomFastText style={styles.SplashText}>BOMB POT: </CustomFastText>
              <CustomFastText style={styles.SplashAmount}>{`${bombAnte / bigBlind}BB Ante`}</CustomFastText>
            </CustomView>
          )
          : null}
        {splashAmount
          ? (
            <CustomView style={styles.SplashContainer}>
              <CustomFastText style={styles.SplashText}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH: `}</CustomFastText>
              <CustomFastText style={styles.SplashAmount}>{convertNumberToCommasKLC(splashAmount, true, false)}</CustomFastText>
            </CustomView>
          )
          : null}
      </CustomView>
    }
    return null
  }

  return (
    <DoubleDeckerCard
      topContainerComponent={<HeaderComponent />}
      mainInfoComponent={<MainInfoComponent />}
      customStyles={styles.CustomStyles}
      onPress={onItemPress}
      mainInfoStyles={styles.MainInfo}
    />
  )
}

import React, { useMemo, useRef } from 'react'
import { ScrollView, Text, View } from 'react-native'

import {
  CardView,
  CareerProgressBar,
  CircleProgress,
  CircleProgressLabelValue,
  CustomImage,
  CustomTouchableOpacity,
  Filter,
  IconCard,
  LoadProgress,
  UserHandStats,
} from '@components'
import { colors, Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { DIALOG_STATE, GameVariants } from '@constants'

import { makeStyles } from './game-stats.styles'
import { GameStatsProps } from './game-stats.props'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import Presets from '../../../home-cash-games/components/game-list-item/game-list-item.presets'

const filters = [
  { name: 'All', id: 0 },
  { name: 'Texas', id: 1 },
  { name: '4 PLO', id: 2 },
  { name: '5 PLO', id: 17 },
  { name: '6 PLO', id: 20 }
]
const miniGameType = ['0', '1', '2', '17', '20']
const BAR_WIDTH = 87

const HoleCards = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { holeCards, overlap = true, cardType = "" } = props
  const cards = []
  if (cardType === 'HOLE' || !holeCards.isRIT) {
    const renderCards = holeCards.data[0]
    for (let i = 0; i < renderCards.length; i++) {
      cards.push(
        <IconCard
          deck={'tab'}
          key={`key${i}`}
          card={renderCards[i]}
          style={[
            styles.cardIcon,
            { marginRight: overlap ? 0 : 3 },
            { left: overlap ? (-i * 3) : 0 }
          ]}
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
      for (let i = 0; i < renderCardsFirstRow.length; i++) {
        cards.push(
          <View key={`key-rit-${i}`} style={{ flexDirection: 'column' }}>
            <IconCard
              deck={'tab'}
              key={`key-rit-first-${i}`}
              card={renderCardsFirstRow[i]}
              style={[
                styles.cardIcon,
                { marginRight: overlap ? 0 : 3 },
                { left: overlap ? (-i * 3) : 0 }
              ]}
            />
            <IconCard
              deck={'tab'}
              key={`key-rit-second-${i}`}
              card={renderCardsSecondRow[i]}
              style={[
                styles.cardIconRIT,
                { marginRight: overlap ? 0 : 3 },
                { left: overlap ? (-i * 3) : 0 }
              ]}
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

const InfoIconTextWrapper = ({ text, textStyle, onPress, infoIconColor = colors.palette.blue67, align = 'right', infoIconSize = 9 }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.CenteredRow}>
      {align === 'left' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
      <Text numberOfLines={1} style={textStyle}>{text}</Text>
      {align === 'right' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
    </CustomTouchableOpacity>
  )
}

export const GameStats: React.FunctionComponent<GameStatsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    gameType,
    ScreenId,
    userId,
    showCashTopScores = false
  } = props

  const { data, filter, statsLoadingUsers } = store.MyCareerStore
  const { userData, isUserDetailLoading } = store.WinnersStore
  const { topScoresCash } = showCashTopScores ? userData : { topScoresCash: [] }

  useMemo(() => {
    (async () => {
      store.MyCareerStore.setFilter(gameType, 0)
      store.MyCareerStore.getMyCareerStats(ScreenId, gameType, [userId], miniGameType)
      store.WinnersStore.setBasicUserDetailLoading(true)
      showCashTopScores && await store.WinnersStore.fetchUserDetails('LobbyGameProfileHeader', userId, false, ['top_scores_cash'])
      store.WinnersStore.setBasicUserDetailLoading(false)
    })()
  }, [userId])

  const {
    vpip = 0,
    pfr = 0,
    wtsd = 0,
    wsd = 0,
    steal = 0,
    checkRaise = 0,
    threeBet = 0,
    foldToThreeBet = 0,
    cbet = 0,
    foldToCbet = 0
  } = data?.[gameType]?.[userId]?.[filter[gameType]] || {}

  const openDialog = (header, message) => {
    store.ToasterStore.showDialog({ id: ScreenId, status: DIALOG_STATE.NONE, header, message })
  }

  const openVPIPModal = () => {
    openDialog('accountApi.voluntarilyPutInPotHeader', 'accountApi.voluntarilyPutInPotMessages')
  }

  const openPFRModal = () => {
    openDialog('accountApi.preFlopRaiseHeader', 'accountApi.preFlopRaiseMessage')
  }

  const openWSDModal = () => {
    openDialog('accountApi.wonShowdownHeader', 'accountApi.wonShowdownMessage')
  }

  const openWTSDModal = () => {
    openDialog('accountApi.wentToShowdownHeader', 'accountApi.wentToShowdownMessage')
  }

  const openStealModal = () => {
    openDialog('accountApi.stealHeader', 'accountApi.stealMessage')
  }

  const openCheckRaiseModal = () => {
    openDialog('accountApi.checkRaiseHeader', 'accountApi.checkRaiseMessage')
  }

  const openThreeBetModal = () => {
    openDialog('accountApi.threeBetHeader', 'accountApi.threeBetMessage')
  }

  const openFoldToThreeBetModal = () => {
    openDialog('accountApi.foldToThreeBetHeader', 'accountApi.foldToThreeBetMessage')
  }

  const openCBetModal = () => {
    openDialog('accountApi.cBetHeader', 'accountApi.cBetMessage')
  }

  const openFoldToCModal = () => {
    openDialog('accountApi.foldTocBetHeader', 'accountApi.foldTocBetMessage')
  }

  const BetInfo = [
    {
      progress: `${threeBet}%`,
      text: '3-Bet',
      onInfoIconPress: openThreeBetModal,
      color: colors.palette.yellowFFD,
      backgroundColor: colors.palette.yellowFFD
    },
    {
      progress: `${foldToThreeBet}%`,
      text: 'Fold to 3-Bet',
      onInfoIconPress: openFoldToThreeBetModal,
      color: colors.palette.orangeFF,
      backgroundColor: colors.palette.orangeFF70
    },
    {
      progress: `${cbet}%`,
      text: 'C-Bet',
      onInfoIconPress: openCBetModal,
      color: colors.palette.green1D,
      backgroundColor: colors.palette.green1D
    },
    {
      progress: `${foldToCbet}%`,
      text: 'Fold to C-Bet',
      onInfoIconPress: openFoldToCModal,
      color: colors.palette.redE0,
      backgroundColor: colors.palette.redE0
    },
  ]

  const getContentValue = (smallBlind, bigBlind) => {
    if (smallBlind && bigBlind) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
    } else {
      return 0
    }
  }

  const renderItem = useRef(({ item }) => {
    const isRIT = item.isRIT
    const playerCards = {
      isRIT: isRIT,
      data: [item.playerCards]
    }
    const tableCards = item.tableCards
    const tableCardsRIT = item.tableCardsRIT
    const plusSign = item.win >= 0 ? "+" : ""
    const flop = {
      isRIT: isRIT && tableCards[0] !== tableCardsRIT[0],
      data: [
        [tableCards[0] || "card_back", tableCards[1] || "card_back", tableCards[2] || "card_back"],
        [tableCardsRIT[0] || "card_back", tableCardsRIT[1] || "card_back", tableCardsRIT[2] || "card_back"]
      ]
    }
    const turn = {
      isRIT: isRIT && tableCards[3] !== tableCardsRIT[3],
      data: [
        [tableCards[3] || "card_back"],
        [tableCardsRIT[3] || "card_back"]
      ]
    }
    const river = {
      isRIT: isRIT && tableCards[4] !== tableCardsRIT[4],
      data: [
        [tableCards[4] || "card_back"],
        [tableCardsRIT[4] || "card_back"]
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
    }

    return (
      <CardView style={styles.ListItemContainer}>
        <View style={styles.AmountBlindContainer}>
          <View style={styles.WinAmountContainer}>
            <Text style={[styles.WinAmountText, (item.win < 0) && styles.LossAmountText]}>{`${plusSign}${convertNumberToCommasKLC(item.win, true, false, false, false)}`}</Text>
            <Text style={styles.LabelText}>Winnings</Text>
          </View>
          <View style={styles.BlindsContainer}>
            <View style={styles.BlindIconValueContainer}>
              <CustomImage source={images['image_cash_games_blinds_icon']} style={styles.BlindIcon} />
              <Text style={styles.BlindAmountText}>{getContentValue(smallBlind, item.bigBlind)}</Text>
            </View>
            <Text style={[styles.LabelText, styles.BlindsLabelText]}>Blinds</Text>
          </View>
        </View>
        <View style={styles.CardsContainer}>
          <View style={styles.SelfCardsContainer}>
            <Text style={[styles.LabelText, styles.LabelTextCards]}>Hole Cards</Text>
            <HoleCards cardType={"HOLE"} overlap={true} holeCards={playerCards}/>
          </View>
          <View style={styles.CommunityCardsContainer}>
            <View style={styles.FlopContainer}>
              <Text style={[styles.LabelText, styles.LabelTextCards]}>Flop</Text>
              <HoleCards cardType={"FLOP"} overlap={false} holeCards={flop}/>
            </View>
            <View style={styles.TurnContainer}>
              <Text style={[styles.LabelText, styles.LabelTextCards]}>Turn</Text>
              <HoleCards cardType={"TURN"} overlap={false} holeCards={turn}/>
            </View>
            <View style={styles.RiverContainer}>
              <Text style={[styles.LabelText, styles.LabelTextCards]}>River</Text>
              <HoleCards cardType={"RIVER"} overlap={false} holeCards={river}/>
            </View>
          </View>
        </View>
        <View style={styles.DateContainer}>
          <Text style={styles.Date}>
            {formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY)}
          </Text>
        </View>
        <View style={[styles.GameTypeBadge, Presets[miniGamesTypeId]]}>
          <Text style={styles.GameTypeBadgeText}>{GameVariants[miniGamesTypeId] ? GameVariants[miniGamesTypeId].toUpperCase() : GameVariants[1].toUpperCase()}</Text>
        </View>
      </CardView>
    )
  }).current

  return (
    <View style={styles.Container}>
       {(!statsLoadingUsers?.[userId]?.[gameType] || (showCashTopScores && isUserDetailLoading)) ? (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
       ) : (
        <>
          <Filter
            filterKey={'id'}
            selectedFilter={filter[gameType]}
            onChange={(item) => { item && store.MyCareerStore.setFilter(gameType, item.id) }}
            filterList={filters}
            filterButtonStyle={styles.FilterButton}
          />
          <ScrollView contentContainerStyle={styles.Wrapper}>
            <View style={styles.MeterContainer}>
              <CardView style={styles.CircularProgressContainer}>
                <CircleProgress
                  VPIPProgressColor={colors.palette.green1D}
                  PFRProgressColor={colors.palette.yellowFFD}
                  vpip={vpip}
                  pfr={pfr}
                />
                <View style={styles.CircleProgressLabelContainer}>
                  <CircleProgressLabelValue color={colors.palette.yellowFFD} onPress={openVPIPModal} value={vpip} label={'VPIP'} infoIconColor={colors.palette.grey92}/>
                  <CircleProgressLabelValue color={colors.palette.green1D} onPress={openPFRModal} value={pfr} label={'PFR'} infoIconColor={colors.palette.grey92}/>
                </View>
              </CardView>
              <CardView style={styles.CircularProgressContainer}>
                <CircleProgress
                  VPIPProgressColor={colors.palette.green1D}
                  PFRProgressColor={colors.palette.yellowFFD}
                  vpip={wtsd}
                  pfr={(wsd * wtsd / 100)}
                />
                <View style={styles.CircleProgressLabelContainer}>
                   <CircleProgressLabelValue color={colors.palette.yellowFFD} onPress={openWTSDModal} value={wtsd} label={'WTSD'} infoIconColor={colors.palette.grey92}/>
                   <CircleProgressLabelValue color={colors.palette.green1D} onPress={openWSDModal} value={wsd} label={'WSD'} infoIconColor={colors.palette.grey92}/>
                </View>
              </CardView>
            </View>
            <View style={styles.RaiseProgressWrapper}>
              <CardView style={styles.RowProgressContainer}>
                <View style={styles.HorizontalProgressContentContainer}>
                  <View style={styles.SpaceBetweenRow}>
                    <InfoIconTextWrapper text={'Steal'} textStyle={styles.StealText} onPress={openStealModal} infoIconColor={colors.palette.grey92} infoIconSize={13}/>
                  </View>
                  <View style={styles.StealProgressContainer}>
                    <Text style={styles.ProgressText}>{steal}%</Text>
                    <CareerProgressBar progress={steal} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
                  </View>
                </View>
                <View style={styles.HorizontalProgressContentContainer}>
                  <View style={styles.SpaceBetweenRow}>
                    <InfoIconTextWrapper text={'Check Raise'} textStyle={styles.StealText} onPress={openCheckRaiseModal} infoIconColor={colors.palette.grey92} infoIconSize={13}/>
                  </View>
                  <View style={styles.StealProgressContainer}>
                    <Text style={styles.ProgressText}>{checkRaise}%</Text>
                    <CareerProgressBar progress={checkRaise} barWidth={BAR_WIDTH} containerStyle={styles.ProgressContainer} />
                  </View>
                </View>
              </CardView>
              <View style={styles.MarginBetweenRow}/>
            </View>
            <UserHandStats data={BetInfo}/>
            {
              showCashTopScores && topScoresCash?.length
                ? <View style={styles.ScoreContainer}>
                    <View style={styles.ScoreTitleContainer}>
                      <CustomImage source={images['my_career_score']} style={styles.ImageIcon} />
                      <Text style={styles.ScoreTitle}>
                        Top 5 Hands <Text style={styles.ScoreSubText}>(Last 3 Months)</Text>
                      </Text>
                    </View>
                  {
                    topScoresCash.map((item, index) => {
                      return (
                        <View style={{ }} key={`top-scores-${String(index)}`}>
                          {renderItem({ item })}
                        </View>
                      )
                    })
                  }
                </View>
                : null
            }
            <View style={styles.PoweredByContainer}>
              <Text style={styles.PoweredByText}>Powered By PokerShots</Text>
            </View>
          </ScrollView>
        </>
       )}
    </View>
  )
})

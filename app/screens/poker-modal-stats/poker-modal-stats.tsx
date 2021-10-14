import React, { forwardRef, memo, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

import { CustomImage, GenericErrorLottie, PieChart, SwipeModal } from '@components'
import { convertNumberToCommasKLC, FlatList, images } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'

import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-stats.styles'

interface PokerModalStatsComponentProps {
  username: string
  isSeated: boolean
  renderContent: boolean
  userStats: any
  profitLossData: any
  time: number
  gameBigBlind: number
  onHide: () => void
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
}

const ITEM_HEIGHT = 40

const getPercent = (value:number, total:number, decimalPlaces?:number) => {
  if (total && value && total > 0 && value > 0) {
    const percentValue = (value / total) * 100
    if (decimalPlaces || decimalPlaces === 0) {
      return +(percentValue.toFixed(decimalPlaces))
    } else {
      return percentValue
    }
  }
  return 0
}

const ChartSection = (props) => {
  const {
    chartData,
    headerTitle,
    numberOfPlayedHands = -1
  } = props
  return (
  <>
    <View style={styles.ListHeaderContainer}>
      <Text style={styles.ListHeaderTextCenter}>{headerTitle}</Text>
    </View>
    <View style={styles.Session}>
      <View style={styles.PieChartContainer}>

        <PieChart
          type={'advance'}
          radius={40}
          strokeWidth={15}
          zoomFactor={10}
          segmentPercents={chartData.map(item => item.valueInPercent)}
          segmentColors={chartData.map(item => item.color)}
        />

        <CustomImage
          style = {styles.OuterRingImage}
          source={images['image_stats_outer_ring']}
        />

      </View>

      <View style={styles.CheckBox}>
        {
          chartData.map(item => (
            <View style={styles.SB} key={item.label}>
              <View style={[styles.ContentSB, { backgroundColor: item.color }]} />
              <Text style={styles.PieChartDescriptionText}>
                {item.label} : {
                (item.valueInPercent || item.valueInPercent === 0)
                  ? `${item.valueInPercent}%`
                  : '-'
              }
              </Text>
            </View>
          ))
        }
        {
          (numberOfPlayedHands > -1)
            ? < Text style={styles.HandsPlayedText}>
              {`${translate('pokerTable.handsPlayed')} : ${numberOfPlayedHands ?? '-'}`}
              </Text>
            : null
        }
      </View>
    </View>
  </>
  )
}

const PokerModalStatsComponent = memo(
  forwardRef((props: PokerModalStatsComponentProps, ref) => {
    const store = useStores()
    const {
      username,
      userStats,
      profitLossData,
      isSeated,
      time,
      onHide,
      renderContent,
      loaderContainerRef,
      loaderRef,
      setModalOpen,
      gameBigBlind,
    } = props

    const {
      wonHands,
      flopSeen,
      flopSeenOnBB,
      flopSeenOnSB,
      flopSeenOther,
      noShowDown,
      showDown,
      numberOfPlayedHands,
    } = userStats || { }

    const gameStatsModalRef = useRef(null)
    const mainContainerRef = useRef<View>(null)

    const flopSeenData = [
      {
        label: translate('pokerTable.onSB'),
        valueInPercent: getPercent(flopSeenOnSB, flopSeen, 0),
        color: colors.palette.green8B,
      },
      {
        label: translate('pokerTable.onBB'),
        valueInPercent: getPercent(flopSeenOnBB, flopSeen, 0),
        color: colors.palette.orange43,
      },
      {
        label: translate('pokerTable.others'),
        valueInPercent: getPercent(flopSeenOther, flopSeen, 0),
        color: colors.palette.red4E
      },
    ]

    const totalDown = showDown + noShowDown

    const handsWonData = [
      {
        label: translate('pokerTable.showdown'),
        valueInPercent: getPercent(showDown, totalDown, 0),
        color: colors.palette.green8B,
      }, {
        label: translate('pokerTable.noShowdown'),
        valueInPercent: getPercent(noShowDown, totalDown, 0),
        color: colors.palette.orange43,
      },
    ]
    const show = () => {
      if (!gameStatsModalRef?.current) {
        Sentry.log(`Screen: poker-modal-stats, method: show, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`)
      }
      gameStatsModalRef.current && gameStatsModalRef.current.show()
    }

    const hide = () => {
      if (!gameStatsModalRef?.current) {
        Sentry.log(`Screen: poker-modal-stats, method: hide, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`)
      }
      gameStatsModalRef.current && gameStatsModalRef.current.hide()
    }

    const onModalHide = useRef(() => {
      if (!gameStatsModalRef?.current) {
        Sentry.log(
          `Screen: poker-modal-stats, method: onModalHide, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`,
        )
      }
      gameStatsModalRef.current && gameStatsModalRef.current.hide()
      onHide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }

    const renderListItem = ({ item }) => {
      const isSelf = item.username === username
      const isProfit = item.profit > 0
      return (
        <View style={styles.ContentListItem}>
          <Text numberOfLines={1} style={[styles.ContentListItemText, isSelf && styles.ContentTextForMe]}>
            {item.username}
          </Text>
          <Text numberOfLines={1} style={[styles.ContentListCenterItemText, isSelf && styles.ContentTextForMe]}>
            {convertNumberToCommasKLC(item.buyIn, false, true, false)}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.ContentListRightItemText,
              isSelf ? styles.ContentTextForMe : !isProfit && styles.ContentListRightItemTextRed,
            ]}
          >
            {isProfit ? '+' : ''}
            {store.PokerTables.getFormattedBalance(item.profit, gameBigBlind, false)}
          </Text>
        </View>
      )
    }

    const footerComponent = () => {
      return !profitLossData.length ? null : (
        <Text style={styles.HelperText}>
          {translate('pokerTable.statsOnlyForCurrentSeatedPlayers')}
        </Text>
      )
    }

    return (
      <SwipeModal
        ref={gameStatsModalRef}
        tag={'PokerModalGameTableStats'}
        onBackdropPress={hide}
        onModalHide={onModalHide}
        showHeader={false}
        horizontal={true}
        slideDirection={'right'}
        animationOffset={-200}
        animationDuration={300}
        contentContainerStyle={styles.Container}
        animatedContainerStyle={styles.Container}
        lazy={true}
        modalStyle={styles.Modal}
        onModalShow={setModalOpen}
        renderContent={renderContent}
        loaderContainerRef={loaderContainerRef}
        loaderRef={loaderRef}
      >
        <View ref={mainContainerRef} style={styles.StatsContainer}>
          <View style={styles.GameResultContainer}>
            <View style={styles.HeaderContainer}>
              <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
              <Text style={styles.HeaderText}>
                {translate('pokerTable.gameResults')}
              </Text>
            </View>
            <Text style={styles.AntiBankingTimeText}>
              {translate('pokerTable.antiBankingTime').replace('__TIME__', time)}
            </Text>
            <View style={[styles.ListHeaderContainer, styles.PV8]}>
              <Text numberOfLines={1} style={styles.ListHeaderTextLeft}>
                {translate('pokerTable.player')}
              </Text>
              <Text numberOfLines={1} style={styles.ListHeaderTextRight}>
                {translate('pokerTable.buyIn')}
              </Text>
              <Text numberOfLines={1} style={styles.ListHeaderTextRight}>
                {translate('pokerTable.winnings')}
              </Text>
            </View>
            <View style={styles.StatsContainer}>
              <FlatList
                style={styles.FlatList}
                data={profitLossData}
                renderItem={renderListItem}
                keyExtractor={(item) => item.username}
                getItemLayout={getItemLayout}
                ListEmptyComponent={
                  <GenericErrorLottie
                    detail={translate(`emptyStateMessages.noGameResultsAvailable`)}
                    isLottie={false}
                    isImage={false}
                  />
                }
                ListFooterComponent={footerComponent}
                ItemSeparatorComponent={() => <View style={styles.FlatListSeparator} />}
              />
            </View>
          </View>

          <View style={styles.SessionStatsContainer}>
            <View style={styles.HeaderContainer}>
              <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
              <Text style={[styles.HeaderText, styles.MV10]}>{translate('pokerTable.mySessionStats')}</Text>
            </View>
            {isSeated ? (
              <>
                <ChartSection
                  headerTitle={translate('pokerTable.flopsSeen').replace('__FLOPS_SEEN__', flopSeen)}
                  chartData={flopSeenData}
                />
                <ChartSection
                  headerTitle={translate('pokerTable.handsWon').replace('__HANDS_WON__', wonHands)}
                  chartData={handsWonData}
                  numberOfPlayedHands={numberOfPlayedHands}
                />
              </>
            ) : (
              <View style={styles.EmptyStatsContainer}>
                <View style={styles.ListHeaderContainer}>
                  <Text style={styles.ListHeaderTextCenter}>
                    {translate('pokerTable.noStatsAvailable')}
                  </Text>
                </View>
                <GenericErrorLottie
                  detail={translate(`emptyStateMessages.noSessionStatsAvailable`)}
                  isLottie={false}
                  isImage={false}
                />
              </View>
            )}
          </View>
        </View>
      </SwipeModal>
    )
  }),
)

interface PokerModalStatsProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalStats = forwardRef((props: PokerModalStatsProps, ref) => {
  const store = useStores()

  const [data, setData] = useState({
    loaded: false,
    userProfitLossList: [],
    gameStats: {},
    gameAntiBankingTime: 0,
    userSeated: false,
    roomId: null,
    gameBigBlind: null,
  })

  const gameStatsModalRef = useRef(null)
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const isModalOpen = useRef(false)
  const isDataReceived = useRef(false)

  const loaderHide = () => {
    loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }

  const setModalOpen = () => {
    if (isDataReceived.current) {
      loaderHide()
    }
    isModalOpen.current = true
  }

  const loaderShow = () => {
    loaderContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef.current.setNativeProps({ animating: true })
  }

  const getData = useRef(async (gameState) => {
    const table = store.PokerTables.activeTable
    const { gameAntiBankingTime, gameBigBlind } = gameState.state

    const userProfitLossList = await table.c.getProfitLossDetails()

    let gameStatsData = { gameStats: {} }
    if (table.userSeated) {
      const data = await table.c.getUserStatistics()
      if (data.success) {
        gameStatsData = data
      }
    }

    setData({
      loaded: true,
      userProfitLossList,
      gameStats: gameStatsData?.gameStats ?? {},
      gameAntiBankingTime,
      userSeated: table.userSeated,
      roomId: table.roomId,
      gameBigBlind,
    })

    if (isModalOpen.current) {
      loaderHide()
    }
    isDataReceived.current = true
  }).current

  const onHide = () => {
    setData({
      loaded: false,
      userProfitLossList: [],
      gameStats: {},
      gameAntiBankingTime: 0,
      userSeated: false,
      roomId: null,
      gameBigBlind: null,
    })
    loaderHide()
  }

  const show = async (gameState) => {
    if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected) {
      loaderShow()
      if (!gameStatsModalRef?.current) {
        Sentry.log(
          `Screen: poker-modal-stats, method: parent show, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`,
        )
      }
      gameStatsModalRef.current && gameStatsModalRef.current.show()
      await getData(gameState)
    }
  }

  const hide = () => {
    if (!gameStatsModalRef?.current) {
      Sentry.log(
        `Screen: poker-modal-stats, method: parent hide, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`,
      )
    }
    gameStatsModalRef.current && gameStatsModalRef.current.hide()
    loaderHide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalStatsComponent
      ref={gameStatsModalRef}
      username={store.AuthStore.userNickname}
      userStats={data.gameStats}
      profitLossData={data.userProfitLossList}
      isSeated={data.userSeated}
      time={data.gameAntiBankingTime}
      gameBigBlind={data.gameBigBlind}
      renderContent={data.loaded}
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
    />
  )
})

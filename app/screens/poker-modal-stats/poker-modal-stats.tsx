import React, { forwardRef, memo, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { useStores } from '@models'
import { convertNumberToCommasKLC, FlatList } from '@utils'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './poker-modal-stats.styles'
import { GenericErrorLottie, PieChart, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'
import { Sentry } from '@services'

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

const getPercent = (value, total) => {
  if (total && value && total > 0 && value > 0) {
    return (value / total) * 100
  }
  return 0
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
        <Text style={styles.HelperText}>Stats only for current seated players</Text>
      )
    }

    const totalDown = showDown + noShowDown

    const onModalHide = useRef(() => {
      if (!gameStatsModalRef?.current) {
        Sentry.log(
          `Screen: poker-modal-stats, method: onModalHide, ref: gameStatsModalRef, refValue: ${gameStatsModalRef}`,
        )
      }
      gameStatsModalRef.current && gameStatsModalRef.current.hide()
      onHide()
    }).current

    return (
      <SwipeModal
        ref={gameStatsModalRef}
        tag={'PokerModalGameTableStats'}
        onBackdropPress={() => {
          hide()
        }}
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
              <Text style={styles.HeaderText}>Game Results</Text>
            </View>
            <Text style={styles.AntiBankingTimeText}>Anti Banking Time: {time} mins</Text>
            <View style={[styles.ListHeaderContainer, styles.PV8]}>
              <Text numberOfLines={1} style={styles.ListHeaderTextLeft}>
                Player
              </Text>
              <Text numberOfLines={1} style={styles.ListHeaderTextRight}>
                Buy-in
              </Text>
              <Text numberOfLines={1} style={styles.ListHeaderTextRight}>
                Winnings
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
            <Text style={[styles.HeaderText, styles.MV10]}>My Session Stats</Text>
            <View style={styles.ListHeaderContainer}>
              <Text style={styles.ListHeaderTextCenter}>Flops Seen</Text>
              <Text style={styles.ListHeaderTextCenter}>Hands Won</Text>
            </View>
            {isSeated ? (
              <>
                <View>
                  <View style={styles.Session}>
                    <View style={styles.Section}>
                      <PieChart
                        radius={35}
                        strokeWidth={5}
                        segmentPercents={[
                          getPercent(flopSeenOnSB, flopSeen),
                          getPercent(flopSeenOnBB, flopSeen),
                          getPercent(flopSeenOther, flopSeen),
                        ]}
                        gaugeText={flopSeen ?? '-'}
                        segmentColors={[colors.palette.green8B, colors.palette.orange43, colors.palette.red4E]}
                        gaugeTextStyle={styles.GaugeText}
                      />

                      <View style={styles.CheckBoxContainer}>
                        <View style={styles.CheckBox}>
                          <View style={styles.ContentSB} />
                          <Text style={styles.PieChartDescriptionText}>On SB : {flopSeenOnSB ?? '-'}</Text>
                        </View>

                        <View style={styles.CheckBox}>
                          <View style={styles.ContentBB} />
                          <Text style={styles.PieChartDescriptionText}>On BB : {flopSeenOnBB ?? '-'}</Text>
                        </View>

                        <View style={styles.CheckBox}>
                          <View style={styles.ContentOthers} />
                          <Text style={styles.PieChartDescriptionText}>Others : {flopSeenOther ?? '-'}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.Section}>
                      <PieChart
                        radius={35}
                        strokeWidth={5}
                        segmentPercents={[getPercent(showDown, totalDown), getPercent(noShowDown, totalDown)]}
                        gaugeText={isNaN(totalDown) ? '-' : totalDown}
                        segmentColors={[colors.palette.green8B, colors.palette.orange43]}
                        gaugeTextStyle={styles.GaugeText}
                      />
                      <View style={styles.CheckBoxContainer}>
                        <View style={styles.CheckBox}>
                          <View style={styles.ContentSB} />
                          <Text style={styles.PieChartDescriptionText}>Showdown : {showDown ?? '-'}</Text>
                        </View>
                        <View style={styles.CheckBox}>
                          <View style={styles.ContentBB} />
                          <Text style={styles.PieChartDescriptionText}>No Showdown : {noShowDown ?? '-'}</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  <Text style={styles.HandsPlayedText}>Hands Played : {numberOfPlayedHands ?? '-'}</Text>
                </View>
              </>
            ) : (
              <GenericErrorLottie
                detail={translate(`emptyStateMessages.noSessionStatsAvailable`)}
                // lottieSource={NoItemsLottie}
                isLottie={false}
                isImage={false}
              />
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
    loaderContainerRef.current &&
      loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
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

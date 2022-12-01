import React, { forwardRef, memo, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, PieChart, SwipeModal } from '@components'
import { FlatList, getPercent, images } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-stats.styles'

interface PokerModalStatsComponentProps {
  username: string
  isSeated: boolean
  isZoom: boolean
  renderContent: boolean
  userStats: any
  profitLossData: any
  userTotalCount: number
  time: number
  gameBigBlind: number
  onHide: () => void
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
  commonModalRef: MutableRefObject<{ show: (arg?) => void; hide: () => void }>
}

const ITEM_HEIGHT = 40

const ChartSection = (props) => {
  const {
    chartData,
    headerTitle,
    numberOfPlayedHands = -1
  } = props
  return (
  <>
    <View style={styles.ListHeaderContainer}>
      <CustomText style={styles.ListHeaderTextCenter}>{headerTitle}</CustomText>
    </View>
    <View style={styles.Session}>
      <View style={styles.PieChartContainer}>
        <PieChart
          type={'advance'}
          radius={36}
          strokeWidth={14}
          zoomFactor={1}
          segmentPercents={chartData.map(item => item.valueInPercent)}
          segmentColors={chartData.map(item => item.color)}
        />
        <CustomImage style = {styles.OuterRingImage} source={images['image_stats_outer_ring']} />
      </View>

      <View style={styles.CheckBox}>
        {
          chartData.map(item => (
            <View style={styles.SB} key={item.label}>
              <View style={[styles.ContentSB, { backgroundColor: item.color }]} />
              <CustomText style={styles.PieChartDescriptionText}>
                {item.label} : {
                (item.valueInPercent || item.valueInPercent === 0)
                  ? `${item.valueInPercent}%`
                  : '-'
              }
              </CustomText>
            </View>
          ))
        }
        {
          numberOfPlayedHands
            ? <CustomText style={styles.HandsPlayedText}>{`${translate('pokerTable.handsPlayed')} : ${numberOfPlayedHands ?? '-'}`}</CustomText>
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
      userTotalCount,
      isSeated,
      isZoom,
      time,
      onHide,
      renderContent,
      loaderContainerRef,
      loaderRef,
      setModalOpen,
      gameBigBlind,
      commonModalRef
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

    const sortedProfitList = profitLossData?.sort((a, b) => {
      const multipleUsernameString = `${username.toLowerCase()}(`
      if (
        (String(a.username).toLowerCase() === String(username).toLowerCase()) ||
        String(a.username).toLowerCase().indexOf(multipleUsernameString) >= 0
      ) {
        return -1
      } else if (
        (String(b.username).toLowerCase() === String(username).toLowerCase()) ||
        String(b.username).toLowerCase().indexOf(multipleUsernameString) >= 0
      ) {
        return 1
      }
      return (b.profit - a.profit)
    })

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
      gameStatsModalRef.current?.show()
    }

    const hide = () => {
      gameStatsModalRef.current?.hide()
    }

    const onModalHide = useRef(() => {
      gameStatsModalRef.current?.hide()
      onHide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }

    const renderListItem = ({ item }) => {
      const multipleUsernameString = `${username.toLowerCase()}(`
      const isSelf =
        String(item.username).toLowerCase() === String(username).toLowerCase() ||
        String(item.username).toLowerCase().indexOf(multipleUsernameString) >= 0
      const isProfit = item.profit > 0
      return (
        <View style={styles.ContentListItem}>
          <CustomText numberOfLines={1} style={[styles.ContentListItemText, isSelf && styles.ContentTextForMe]}>
            {item.username}{item?.playerCount > 1 ? `(${item.playerCount})` : ''}
          </CustomText>
          <CustomText numberOfLines={1} style={[styles.ContentListCenterItemText, isSelf && styles.ContentTextForMe]}>
            {store.PokerTables.getFormattedBalance(item.buyIn, gameBigBlind, false)}
          </CustomText>
          <CustomText
            numberOfLines={1}
            style={[
              styles.ContentListRightItemText,
              isSelf ? styles.ContentTextForMe : !isProfit && styles.ContentListRightItemTextRed,
            ]}
          >
            {isProfit ? '+' : ''}
            {store.PokerTables.getFormattedBalance(item.profit, gameBigBlind, false)}
          </CustomText>
        </View>
      )
    }

    const footerComponent = () => {
      return !profitLossData?.length ? null : (
        <CustomText style={styles.HelperText}>
          {translate('pokerTable.statsOnlyForCurrentSeatedPlayers')}
        </CustomText>
      )
    }

    const onInfoIconPress = () => {
      if (commonModalRef?.current) {
        commonModalRef.current.show({
          message: translate('pokerTable.antiBankingInfo'),
          header: translate('pokerTable.antiBankingHeader'),
          secondHeader: translate('pokerTable.unfairPolicyHeader'),
          secondDescription: translate('pokerTable.unfairPolicyInfo'),
          footerText: translate('pokerTable.rakeInfo'),
          buttons: [
            { label: 'Okay', handler: () => commonModalRef.current?.hide() },
          ],
        })
      }
    }

    return (
      <SwipeModal
        ref={gameStatsModalRef}
        tag={'PokerModalStats'}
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
              <CustomText style={styles.HeaderText}>
                {translate('pokerTable.gameResults')}
              </CustomText>
              {
                isZoom ? (
                  <View style={styles.PlayerCountContainer}>
                    <CustomImage style={styles.Icon} source={images['image_open_table_white']} />
                    <CustomText style={styles.PlayerCountText}>{userTotalCount}</CustomText>
                  </View>
                ) : null
              }
            </View>
            {
              isZoom
                ? null
                : (
                  <View style = {styles.AntiBankingTimeContainer}>
                    <CustomText style={styles.AntiBankingTimeText}>
                      {translate('pokerTable.antiBankingTime').replace('__TIME__', String(time))}
                    </CustomText>
                    <CustomTouchableOpacity
                      onPress={onInfoIconPress}
                      hitSlop={styles.InfoIconContainerHitSlop}
                    >
                      <Icon name={'info-icon-big'} color={colors.palette.white} size={12} />
                    </CustomTouchableOpacity>
                    </View>
                  )
            }
            <View style={[styles.ListHeaderContainer, styles.PV8]}>
              <CustomText numberOfLines={1} style={styles.ListHeaderTextLeft}>
                {translate('pokerTable.player')}
              </CustomText>
              <CustomText numberOfLines={1} style={styles.ListHeaderTextRight}>
                {translate('pokerTable.buyIn')}
              </CustomText>
              <CustomText numberOfLines={1} style={styles.ListHeaderTextRight}>
                {translate('pokerTable.winnings')}
              </CustomText>
            </View>
            <View style={styles.StatsContainer}>
              <FlatList
                style={styles.FlatList}
                data={sortedProfitList}
                renderItem={renderListItem}
                keyExtractor={(item, index) => `${item.username}-${index}`}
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
              <CustomText style={[styles.HeaderText, styles.MV10]}>{translate('pokerTable.mySessionStats')}</CustomText>
            </View>
            {isSeated ? (
              <>
                {!isZoom &&
                  <ChartSection
                    headerTitle={translate('pokerTable.flopsSeen').replace('__FLOPS_SEEN__', `${getPercent(flopSeen, numberOfPlayedHands, 0)}% (${flopSeen})`)}
                    chartData={flopSeenData}
                    numberOfPlayedHands={numberOfPlayedHands}
                    newType={true}
                  />
                }
                <ChartSection
                  headerTitle={translate('pokerTable.handsWon').replace('__HANDS_WON__', `${getPercent(wonHands, numberOfPlayedHands, 0)}% (${wonHands})`)}
                  chartData={handsWonData}
                  numberOfPlayedHands={numberOfPlayedHands}
                />
              </>
            ) : (
              <View style={styles.EmptyStatsContainer}>
                <View style={styles.ListHeaderContainer}>
                  <CustomText style={styles.ListHeaderTextCenter}>
                    {translate('pokerTable.noStatsAvailable')}
                  </CustomText>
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
  const { commonModal } = props.componentsRef

  const [data, setData] = useState({
    loaded: false,
    userProfitLossList: [],
    userTotalCount: 0,
    gameStats: {},
    gameAntiBankingTime: 0,
    userSeated: false,
    roomId: null,
    gameBigBlind: null,
    isZoom: false,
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
    const { gameAntiBankingTime, gameBigBlind } = gameState
    const _table = table.newGameEngine ? table : table.c
    const { userProfitLossList, userTotalCount = 0 } = await _table.getProfitLossDetails()

    let gameStatsData = { gameStats: {} }
    if (table.userSeated) {
      const data = await _table.getUserStatistics()
      if (data.success) {
        gameStatsData = data
      }
    }

    setData({
      loaded: true,
      userProfitLossList,
      userTotalCount,
      gameStats: gameStatsData?.gameStats ?? {},
      gameAntiBankingTime,
      userSeated: table.userSeated,
      roomId: table.roomId,
      gameBigBlind,
      isZoom: table?.lobbyId && table?.lobbyId === 11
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
      userTotalCount: 0,
      gameStats: {},
      gameAntiBankingTime: 0,
      userSeated: false,
      roomId: null,
      gameBigBlind: null,
      isZoom: false,
    })
    loaderHide()
  }

  const show = async (gameState) => {
    if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected) {
      loaderShow()
      gameStatsModalRef.current?.show()
      await getData(gameState)
    }
  }

  const hide = () => {
    gameStatsModalRef.current?.hide()
    loaderHide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalStatsComponent
      ref={gameStatsModalRef}
      username={store.AuthStore.userNickname}
      userStats={data.gameStats}
      profitLossData={data.userProfitLossList}
      userTotalCount={data.userTotalCount}
      isSeated={data.userSeated}
      isZoom={data.isZoom}
      time={data.gameAntiBankingTime}
      gameBigBlind={data.gameBigBlind}
      renderContent={data.loaded}
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
      commonModalRef={commonModal}
    />
  )
})

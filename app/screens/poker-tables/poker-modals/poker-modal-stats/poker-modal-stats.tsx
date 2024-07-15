import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomFastText, CustomImage, CustomTouchableOpacity, GenericErrorLottie, Icon, SwipeModal } from '@components'
import { FlatList, images, convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './poker-modal-stats.styles'
import { LOBBY_ID } from '@constants'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { InitialStatsData, PokerModalStatsProps, PokerModalStatsRef, StatsDataRef } from './poker-modal-stats.props'
import { OffloadChipsDescription } from '../../poker-table-main/utils/poker-game-utils-components'

const HeaderContainer = ({ userTotalCount, antiBankingTime, onInfoIconPress, isZoom = false, winningsTransferLimit, onWinningsTransferInfoPress, chipsOffloadEnabled }) => {
  const antiBankingText = translate('pokerTable.antiBankingTime').replace('__TIME__', String(antiBankingTime))
  const winningsTransferText = translate('pokerTable.winningsTransferLimit').replace('__WINNINGS_TRANSFER_LIMIT__', String(winningsTransferLimit))
  return (
    <View style={styles.HeaderContainer}>
      <View>
      {!isZoom
        ? (
          <CustomTouchableOpacity style={styles.AntiBankingTimeContainer} onPress={onInfoIconPress} hitSlop={styles.InfoIconContainerHitSlop}>
            <CustomFastText style={styles.AntiBankingTimeText}>{antiBankingText}</CustomFastText>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={12} />
          </CustomTouchableOpacity>
          )
        : (<View/>)
      }
      {(winningsTransferLimit > 0 && chipsOffloadEnabled)
        ? (
          <CustomTouchableOpacity style={styles.AntiBankingTimeContainer} onPress={onWinningsTransferInfoPress}>
            <CustomFastText style={styles.AntiBankingTimeText}>{winningsTransferText}</CustomFastText>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={12} />
          </CustomTouchableOpacity>
          )
        : (<View/>)
      }
      </View>
      { userTotalCount > 0
        ? (
          <View style={styles.PlayerCountContainer}>
            <CustomImage style={styles.Icon} source={images['image_open_table_white']} contentFit={'contain'}/>
            <CustomFastText style={styles.PlayerCountText}>{userTotalCount}</CustomFastText>
          </View>
          )
        : null
      }
    </View>
  )
}

const ListHeader = memo(() => {
  return (
    <View style={[styles.ListHeaderContainer, styles.PV8]}>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextLeft}>
        {translate('pokerTable.player')}
      </CustomFastText>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextRight}>
        {translate('pokerTable.buyIn')}
      </CustomFastText>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextRight}>
        {translate('pokerTable.winnings')}
      </CustomFastText>
    </View>
  )
})

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const ITEM_HEIGHT = 40

export const PokerModalStats = memo(forwardRef((props: PokerModalStatsProps, ref: Ref<PokerModalStatsRef>) => {

  const store = useStores()
  const table = store.PokerTables.activeTable
  const chipsOffloadEnabled = store.AppStaticConfigStore?.gameTableConfig?.chipsOffloadEnabled
  const { transferWinningsHeader, transferWinningsInfo1, transferWinningsInfo2 } = store.AppStaticConfigStore.gameTableConfig.chipsOffloadConfig
  const { commonModal } = props.componentsRef

  const [isVisible, setIsVisible] = useState(false)
  const [data, setData] = useState<StatsDataRef>(InitialStatsData)
  // const [badBeatSummaryData, setBadBeatSummaryData] = useState<BadBeatSummaryData>(InitialBadBeatSummaryData)

  const gameStatsModalRef = useRef(null)
  const isModalOpen = useRef(false)
  const statsData = useRef<StatsDataRef>(null)
  // const badBeatSummaryDataRef = useRef<BadBeatSummaryData>(null)

  const username = store.AuthStore.userNickname

  const sortedProfitList = data?.userProfitLossList?.sort((a, b) => {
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

  const putData = useRef(() => {
    if (isModalOpen.current && statsData.current) {
      setData(statsData.current)
    }

    // if (isModalOpen.current && badBeatSummaryDataRef.current) {
    //   setBadBeatSummaryData(badBeatSummaryDataRef.current)
    // }
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    if (table?.connected) {
      const gameState = table?.c?.gameState || {}
      const { gameAntiBankingTime, gameBigBlind, gameTransferLimit = 0 } = gameState
      const _table = table.newGameEngine ? table : table.c
      const { userProfitLossList, userTotalCount = 0 } = await _table.getProfitLossDetails()

      const isZoom = table?.lobbyId === LOBBY_ID.ZOOM_GAME
      const roomId = table?.roomId || 0

      statsData.current = {
        userTotalCount: userTotalCount || userProfitLossList?.length || -1,
        isZoom,
        userProfitLossList,
        gameBigBlind,
        gameAntiBankingTime,
        gameTransferLimit,
        roomId,
        loaded: true,
      }
    }
    putData()
  }).current

  // const getGameBBCData = useRef(async () => {
  //   const badBeatSummary = await PokerModalUserInfoUtils.getBadBeatSummary([store.AuthStore.userId], store.BadBeatCounterStore)
  //   badBeatSummaryDataRef.current = badBeatSummary
  //   putData()
  // }).current

  const show = useRef(() => {
    setIsVisible(true)
    getData()
    // getGameBBCData()
  }).current

  const hide = useRef(() => {
    gameStatsModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setData(InitialStatsData)
    // setBadBeatSummaryData(InitialBadBeatSummaryData)
    isModalOpen.current = false
    statsData.current = null
    // badBeatSummaryDataRef.current = null
  }).current

  const onModalShow = useRef(async () => {
    isModalOpen.current = true
    putData()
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
        <CustomFastText numberOfLines={1} style={[styles.ContentListItemText, isSelf && styles.ContentTextForMe]} ellipsizeMode={'tail'}>
          {item.username}{item?.playerCount > 1 ? `(${item.playerCount})` : ''}
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={[styles.ContentListCenterItemText, isSelf && styles.ContentTextForMe]}>
          {PokerGameUtils.getFormattedGameBalance(item.buyIn, data.gameBigBlind, table?.isStackBB)}
        </CustomFastText>
        <CustomFastText
          numberOfLines={1}
          style={[
            styles.ContentListRightItemText,
            isSelf ? styles.ContentTextForMe : !isProfit && styles.ContentListRightItemTextRed,
          ]}
        >
          {isProfit ? '+' : ''}
          {PokerGameUtils.getFormattedGameBalance(item.profit, data.gameBigBlind, table?.isStackBB)}
        </CustomFastText>
      </View>
    )
  }

  const FooterComponent = () => {
    return !data.userProfitLossList?.length ? null : (
      <CustomFastText style={styles.HelperText}>
        {translate('pokerTable.statsOnlyForCurrentSeatedPlayers')}
      </CustomFastText>
    )
  }

  const onInfoIconPress = useRef(() => {
    commonModal?.current?.show({
      message: translate('pokerTable.antiBankingInfo'),
      header: translate('pokerTable.antiBankingHeader'),
      note: translate('pokerTable.unfairPolicyInfo'),
      buttons: [
        { label: 'Okay', handler: () => commonModal?.current?.hide(), customStyle: { backgroundColor: colors.palette.green04 } },
      ],
    })
  }).current

  const onWinningsTransferInfoPress = useCallback(() => {
    commonModal?.current?.show({
      messageComponent: OffloadChipsDescription(transferWinningsInfo1, transferWinningsInfo2, data.gameTransferLimit, convertNumberToCommasKLC(data.gameTransferLimit * data.gameBigBlind)),
      header: transferWinningsHeader,
      buttons: [
        { label: 'Okay', handler: () => commonModal?.current?.hide(), customStyle: { backgroundColor: colors.palette.green04 } },
      ],
    })
  }, [data.gameTransferLimit])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalStats'}
      onBackdropPress={hide}
      isVisible={true}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      renderContent={true}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
    >
      {!data.loaded
        ? <Loader />
        : <View style={styles.StatsContainer}>
            <View style={styles.GameResultContainer}>
              <HeaderContainer userTotalCount={data.userTotalCount} antiBankingTime={data.gameAntiBankingTime} onInfoIconPress={onInfoIconPress} isZoom={data.isZoom} winningsTransferLimit={data.gameTransferLimit} onWinningsTransferInfoPress={onWinningsTransferInfoPress} chipsOffloadEnabled={chipsOffloadEnabled} />
              <ListHeader />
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
                  ListFooterComponent={FooterComponent}
                  ItemSeparatorComponent={() => <View style={styles.FlatListSeparator} />}
                />
              </View>
            </View>
            {/* <CustomTouchableOpacity style={styles.BadBeatContainer} onPress={onRunMeterPress}> */}
            {/*  <RunMeter runMeterValue={badBeatSummaryData.runMeterValue} type={RunMeterType.Circular} width={MODAL_WIDTH - 40} /> */}
            {/*  <View style={styles.LabelContainer}> */}
            {/*    <CustomFastText style={styles.RunMeterLabel}>Your Run Meter</CustomFastText> */}
            {/*    <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} /> */}
            {/*  </View> */}
            {/* </CustomTouchableOpacity> */}
          </View>
      }
    </SwipeModal>
  )

}))

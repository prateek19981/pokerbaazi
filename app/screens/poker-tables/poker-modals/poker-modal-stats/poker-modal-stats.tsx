import React, { forwardRef, memo, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon, GenericErrorLottie, SwipeModal } from '@components'
import { FlatList, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-stats.styles'
import { LOBBY_ID } from '@constants'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

interface PokerModalStatsComponentProps {
  username: string
  isZoom: boolean
  renderContent: boolean
  profitLossData: any
  userTotalCount: number
  time: number
  gameBigBlind: number
  onHide: () => void
  onShow: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
  commonModalRef: MutableRefObject<{ show: (arg?) => void; hide: () => void }>
  table: PokerTableView | PokerTableViewNew
}

const AntiBankingContainer = ({ time, onInfoIconPress }) => {
  return (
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

const HeaderContainer = ({ userTotalCount }) => {
  return (
    <View style={styles.HeaderContainer}>
      <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      <CustomText style={styles.HeaderText}>
        {translate('pokerTable.gameResults')}
      </CustomText>
      <View style={styles.PlayerCountContainer}>
        <CustomImage style={styles.Icon} source={images['image_open_table_white']} />
        <CustomText style={styles.PlayerCountText}>{userTotalCount}</CustomText>
      </View>
    </View>
  )
}

const ListHeader = memo(() => {
  return (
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
  )
})

const ITEM_HEIGHT = 40

const PokerModalStatsComponent = memo(forwardRef((props: PokerModalStatsComponentProps, ref) => {
  const store = useStores()
  const {
    username,
    profitLossData,
    userTotalCount,
    isZoom,
    time,
    onHide,
    renderContent,
    loaderContainerRef,
    loaderRef,
    onShow,
    gameBigBlind,
    commonModalRef,
    table
  } = props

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

  const show = useRef(() => {
    gameStatsModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    gameStatsModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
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
          {PokerGameUtils.getFormattedGameBalance(item.buyIn, gameBigBlind, table?.isStackBB)}
        </CustomText>
        <CustomText
          numberOfLines={1}
          style={[
            styles.ContentListRightItemText,
            isSelf ? styles.ContentTextForMe : !isProfit && styles.ContentListRightItemTextRed,
          ]}
        >
          {isProfit ? '+' : ''}
          {PokerGameUtils.getFormattedGameBalance(item.profit, gameBigBlind, table?.isStackBB)}
        </CustomText>
      </View>
    )
  }

  const FooterComponent = () => {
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
        // secondHeader: translate('pokerTable.unfairPolicyHeader'),
        note: translate('pokerTable.unfairPolicyInfo'),
        // footerText: translate('pokerTable.rakeInfo'),
        buttons: [
          { label: 'Okay', handler: () => commonModalRef.current?.hide(), customStyle: { backgroundColor: colors.palette.green04 } },
        ],
      })
    }
  }

  return (
    <SwipeModal
      ref={gameStatsModalRef}
      tag={'PokerModalStats'}
      onBackdropPress={hide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      lazy={true}
      modalStyle={styles.Modal}
      renderContent={renderContent}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onModalHide={onModalHide}
      onModalShow={onShow}
    >
      <View style={styles.StatsContainer}>
        <View style={styles.GameResultContainer}>
          <HeaderContainer userTotalCount={userTotalCount}/>
          {isZoom ? null : <AntiBankingContainer time={time} onInfoIconPress={onInfoIconPress} />}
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
      </View>
    </SwipeModal>
  ) }),
)

interface PokerModalStatsProps {
  componentsRef: SharedComponentsRef
}

const initialState = { loaded: false, userProfitLossList: [], userTotalCount: 0, gameAntiBankingTime: 0, roomId: null, gameBigBlind: null, isZoom: false }

export const PokerModalStats = forwardRef((props: PokerModalStatsProps, ref) => {
  const store = useStores()
  const table = store.PokerTables.activeTable
  const { commonModal } = props.componentsRef

  const [data, setData] = useState(initialState)

  const gameStatsModalRef = useRef(null)
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)

  const isModalOpen = useRef(false)
  const statsData = useRef(null)

  const loaderHide = () => {
    loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }

  const loaderShow = () => {
    loaderContainerRef.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef.current?.setNativeProps({ animating: true })
  }

  const putData = useRef(() => {
    if (isModalOpen.current && statsData.current) {
      setData(statsData.current)
      loaderHide()
    }
  }).current

  const getData = useRef(async (gameState) => {
    const table = store.PokerTables.activeTable
    const { gameAntiBankingTime, gameBigBlind } = gameState
    const _table = table.newGameEngine ? table : table.c
    const { userProfitLossList, userTotalCount = 0 } = await _table.getProfitLossDetails()

    const isZoom = table?.lobbyId && table?.lobbyId === LOBBY_ID.ZOOM_GAME

    console.log({ userProfitLossList })

    statsData.current = {
      loaded: true,
      userProfitLossList,
      userTotalCount: isZoom ? userTotalCount : userProfitLossList?.length || 0,
      gameAntiBankingTime,
      roomId: table.roomId,
      gameBigBlind,
      isZoom,
    }
    putData()
  }).current

  const onShow = useRef(async () => {
    isModalOpen.current = true
    putData()
  }).current

  const onHide = useRef(() => {
    isModalOpen.current = false
    statsData.current = null
    loaderHide()
    setData(initialState)
  }).current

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
      profitLossData={data?.userProfitLossList}
      userTotalCount={data?.userTotalCount}
      isZoom={data?.isZoom}
      time={data?.gameAntiBankingTime}
      gameBigBlind={data?.gameBigBlind}
      renderContent={data?.loaded}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      commonModalRef={commonModal}
      onHide={onHide}
      onShow={onShow}
      table={table}
    />
  )
})

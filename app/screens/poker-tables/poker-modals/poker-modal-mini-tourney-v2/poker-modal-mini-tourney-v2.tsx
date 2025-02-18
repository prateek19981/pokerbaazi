import {
  IBlindStructureData,
  ICombinedPrizeListData,
  IDynamicLobbyData,
  IRankListData,
  ITableListData,
  IUserTableListData
} from '@baazi-games/connector-services'
import {
  CustomFastText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  LoadProgressV2,
  ModalType,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Logger } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import { AppHaptics, delay, images } from '@utils'
import React, { FC, forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Alert, View } from 'react-native'

import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

import { BlindList } from './components/blind-list/blind-list'
import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { TourneyHeader } from './components/tourney-header/tourney-header'

import {
  IMiniTourneyTabData,
  InitialMiniTourneyTabData,
  InitialTourneyHeaderData,
  IPokerModalMiniTourneyV2Props,
  IPokerModalMiniTourneyV2Ref,
  ITourneyHeaderData,
  TAB_ITEMS
} from './poker-modal-mini-tourney-v2.props.ts'
import { styles } from './poker-modal-mini-tourney-v2.styles.ts'

const Loader: FC = () => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} showLoaderText={false} />
  </View>
)

export const PokerModalMiniTourneyV2 = memo(forwardRef((_props: IPokerModalMiniTourneyV2Props, ref: Ref<IPokerModalMiniTourneyV2Ref>) => {
  const store = useStores()
  const navigation = useNavigation()

  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)
  const [tourneyHeaderData, setTourneyHeaderData] = useState<ITourneyHeaderData>(InitialTourneyHeaderData)
  const [miniTourneyTabData, setMiniTourneyTabData] = useState<IMiniTourneyTabData>(InitialMiniTourneyTabData)

  const pokerModalMiniTourneyV2Ref = useRef<SwipeModalRef>(null)
  const isModalOpen = useRef<boolean>(false)
  const tourneyHeaderDataRef = useRef<ITourneyHeaderData | null>(null)
  const tourneyLobby = useRef<TTourneyDetailsV2Type | null>(null)

  const hide = useRef(() => {
    pokerModalMiniTourneyV2Ref.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setSelectedTab(TAB_ITEMS.NONE)
    setTourneyHeaderData(InitialTourneyHeaderData)
    setMiniTourneyTabData(InitialMiniTourneyTabData)
    isModalOpen.current = false
    tourneyHeaderDataRef.current = null
    tourneyLobby.current = null
  }).current

  const putData = useRef((): void => {
    if (isModalOpen.current && tourneyHeaderDataRef.current) {
      setTourneyHeaderData(tourneyHeaderDataRef.current)
    }
  }).current

  const onModalShow = useRef((): void => {
    isModalOpen.current = true
    putData()
  }).current

  const getTabData = useCallback(async (): Promise<void> => {
    const result = await Promise.all([
      new Promise((resolve) => tourneyLobby.current?.getRankListNew().then(resolve)),
      new Promise((resolve) => tourneyLobby.current?.getTableListNew().then(resolve)),
      new Promise((resolve) => tourneyLobby.current?.getPrizeListNew().then(resolve)),
      new Promise((resolve) => tourneyLobby.current?.getDynamicLobbyData().then(resolve))
    ])
    if (result) {
      const rankListResult = result[0] as IRankListData[]
      const tableListResult = result[1] as IUserTableListData
      const prizeListResult = result[2] as ICombinedPrizeListData
      const dynamicLobbyDataResult = result[3] as IDynamicLobbyData
      setMiniTourneyTabData({
        isLoading: false,
        rankListData: rankListResult?.length ? rankListResult : [],
        tableListData: tableListResult?.tableList || [],
        prizeListData: prizeListResult?.prizeList || [],
        clubbedPrizeListData: prizeListResult?.clubbedPrizeList || [],
        dynamicLobbyData: dynamicLobbyDataResult,
        blindListData: (tourneyLobby.current?.stakeDetails || []) as IBlindStructureData[]
      })
    }
  }, [])

  const getData = useRef((): void => {
    const table = store.PokerTables.activeTable as PokerTableViewNew
    Logger.log(`PokerModalMiniTourneyV2::getData - activeTable: ${table}`)

    try {
      tourneyLobby.current = table?.getTourneyLobby()
      Logger.log('PokerModalMiniTourneyV2::getData - tourneyLobby', tourneyLobby.current)
      if (tourneyLobby.current) {
        getTabData()
        tourneyHeaderDataRef.current = {
          isLoading: false,
          isError: false,
          tourneyLobby: tourneyLobby.current,
          table
        }
      } else {
        Logger.error('PokerModalMiniTourneyV2::getData - no dynamicData or userDynamicData', 'error')
        tourneyHeaderDataRef.current = { ...InitialTourneyHeaderData, isLoading: false, isError: true, table }
      }
    } catch (error) {
      Logger.error('PokerModalMiniTourneyV2::getData - error', error)
      tourneyHeaderDataRef.current = { ...InitialTourneyHeaderData, isLoading: false, isError: true, table }
    }
    putData()
  }).current

  const show = useRef((): void => {
    setSelectedTab(TAB_ITEMS.RANKING)
    getData()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const onTablePress = useRef(async (roomId?: string) => {
    const isOpenTable = store.PokerTables.openTablesRoomIds.includes(roomId)
    if (isOpenTable) {
      hide()
    } else {
      const tourneyTable: ITableListData | undefined = tourneyLobby?.current?.observeTable(roomId)
      if (tourneyTable) {
        if (tourneyTable.maxPlayers && tourneyTable.maxPlayers <= 8) {
          if (store.PokerTables.canJoinTables) {
            hide()
            await delay(200)
            navigation.navigate('PokerTableMain', { openTableIds: [tourneyTable], disableAnimation: true })
          } else {
            Alert.alert(translate('commonMessages.maximumTableOpened'), translate('commonMessages.3TablesAllowed'), [
              { text: 'OK', onPress: undefined }
            ])
          }
        } else {
          Logger.warn('Current app does not support 9-player tables!')
        }
      }
    }
  }).current

  const MiniTourneyTabs = useMemo(() => {
    Logger.log(`PokerModalMiniTourney::MiniTourneyTabs - selectedTab: ${selectedTab}`)

    const TABS = [TAB_ITEMS.RANKING, TAB_ITEMS.PRIZE, TAB_ITEMS.TABLES, TAB_ITEMS.BLINDS]
    return (
      <>
        <View style={styles.TabsContainer}>
          {Object.values(TABS).map((item) => (
            <CustomTouchableOpacity
              key={`mini-tourney-tab-${item}`}
              onPress={() => onPress(item)}
              style={styles.TabBar}
              activeOpacity={1}
            >
              <View style={styles.TabLabelContainer}>
                <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
              </View>
              <View
                style={[
                  styles.ActiveTabIndicator,
                  { backgroundColor: selectedTab === item ? colors.palette.blueE7 : colors.sideDrawerContentBackgroundColorV2 }
                ]}
              />
            </CustomTouchableOpacity>
          ))}
        </View>
      </>
    )
  }, [onPress, selectedTab])

  const RankingListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.RANKING) {
      return null
    }
    return (
      <RankingList
        tourneyHeaderData={tourneyHeaderData}
        onTablePress={onTablePress}
        dynamicLobbyData={miniTourneyTabData.dynamicLobbyData}
        rankListData={miniTourneyTabData.rankListData}
        prizeListData={miniTourneyTabData.prizeListData}
        isLoading={miniTourneyTabData.isLoading}
      />
    )
  }, [miniTourneyTabData.dynamicLobbyData, miniTourneyTabData.isLoading, miniTourneyTabData.prizeListData, miniTourneyTabData.rankListData, onTablePress, selectedTab, tourneyHeaderData])

  const PrizeListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.PRIZE) {
      return null
    }
    return (
      <PrizeList
        clubbedPrizeListData={miniTourneyTabData.clubbedPrizeListData}
        isLoading={miniTourneyTabData.isLoading}
      />
    )
  }, [selectedTab, miniTourneyTabData.clubbedPrizeListData, miniTourneyTabData.isLoading])

  const TableListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.TABLES) {
      return null
    }
    return (
      <TableList
        tableListData={miniTourneyTabData.tableListData}
        onTablePress={onTablePress}
        isLoading={miniTourneyTabData.isLoading}
        table={tourneyHeaderData.table}
      />
    )
  }, [selectedTab, miniTourneyTabData.tableListData, miniTourneyTabData.isLoading, onTablePress, tourneyHeaderData.table])

  const BlindListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.BLINDS) {
      return null
    }
    return (
      <BlindList
        blindListData={miniTourneyTabData.blindListData}
        currentLevel={miniTourneyTabData.dynamicLobbyData?.currentBlindLevel?.tournamentLevel || 0}
        rebuyEndLevel={miniTourneyTabData.dynamicLobbyData?.rebuyFinishLevel || 0}
        isLoading={miniTourneyTabData.isLoading}
      />
    )
  }, [selectedTab, miniTourneyTabData.blindListData, miniTourneyTabData.dynamicLobbyData?.currentBlindLevel?.tournamentLevel, miniTourneyTabData.dynamicLobbyData?.rebuyFinishLevel, miniTourneyTabData.isLoading])

  const TourneyHeaderData = useMemo(() => (
    <TourneyHeader tourneyDetails={tourneyHeaderData.tourneyLobby} table={tourneyHeaderData.table} />
  ), [tourneyHeaderData.table, tourneyHeaderData.tourneyLobby])

  if (selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalMiniTourneyV2'}
      ref={pokerModalMiniTourneyV2Ref}
      onModalShow={onModalShow}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      enableSwipe={false}
      modalType={ModalType.REANIMATED}
    >
      {tourneyHeaderData.isLoading
        ? (
          <Loader />
        )
        : tourneyHeaderData.isError
          ? (
            <GenericErrorLottie
              containerStyle={styles.LottieError}
              detail={translate('pokerTable.miniTourneyFailed')}
              lottieSource={images.image_no_results}
              isLottie={false}
              isImage={true}
            />
          )
          : (
            <View style={styles.FlexOne}>
              <View style={styles.Container}>
                {TourneyHeaderData}
                <View style={styles.BottomContainer}>
                  {MiniTourneyTabs}
                  {RankingListTabData}
                  {PrizeListTabData}
                  {TableListTabData}
                  {BlindListTabData}
                </View>
              </View>
            </View>
          )}
    </SwipeModal>
  )
}))

PokerModalMiniTourneyV2.displayName = 'PokerModalMiniTourneyV2'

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
import { Logger } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import { AppHaptics, delay, images } from '@utils'
import React, { FC, forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

import { BlindList } from './components/blind-list/blind-list'
import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { TourneyHeader } from './components/tourney-header/tourney-header'

import {
  InitialTourneyHeaderData,
  IPokerModalMiniTourneyV2Props,
  IPokerModalMiniTourneyV2Ref,
  ITourneyHeaderData,
  TAB_ITEMS
} from './poker-modal-mini-tourney-v2.props'
import { styles } from './poker-modal-mini-tourney-v2.styles'
import Reanimated, { useAnimatedKeyboard, useAnimatedStyle } from 'react-native-reanimated'

const Loader: FC = () => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} showLoaderText={false} />
  </View>
)

export const PokerModalMiniTourneyV2 = memo(forwardRef((_props: IPokerModalMiniTourneyV2Props, ref: Ref<IPokerModalMiniTourneyV2Ref>) => {
  const store = useStores()

  const { multiDayFinalLevelMsg = '' } = store.AppStaticConfigStore?.messageConfig?.tourney ?? {}

  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)
  const [tourneyHeaderData, setTourneyHeaderData] = useState<ITourneyHeaderData>(InitialTourneyHeaderData)

  const pokerModalMiniTourneyV2Ref = useRef<SwipeModalRef>(null)
  const isModalOpen = useRef<boolean>(false)
  const tourneyHeaderDataRef = useRef<ITourneyHeaderData | null>(null)
  const tourneyLobby = useRef<TTourneyDetailsV2Type | null>(null)

  const keyboard = useAnimatedKeyboard({ isNavigationBarTranslucentAndroid: true, isStatusBarTranslucentAndroid: true })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -keyboard?.height?.value || 0 }]
  }))

  const hide = useRef(() => {
    pokerModalMiniTourneyV2Ref.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setSelectedTab(TAB_ITEMS.NONE)
    setTourneyHeaderData(InitialTourneyHeaderData)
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

  const getData = useRef((): void => {
    const table = store.PokerTables.activeTable as PokerTableViewNew
    Logger.log(`PokerModalMiniTourneyV2::getData - activeTable: ${table}`)

    try {
      tourneyLobby.current = table?.getTourneyLobby()
      Logger.log('PokerModalMiniTourneyV2::getData - tourneyLobby', tourneyLobby.current)
      if (tourneyLobby.current) {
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

  const openTableWithRoomId = useRef(async (roomId?: string) => {
    hide()
    await delay(200)
    tourneyLobby?.current?.openTableWithRoomId(roomId)
  }).current

  const openTableWithUserId = useRef(async (userId: number) => {
    hide()
    await delay(200)
    tourneyLobby?.current?.openTableWithUserId(userId)
  }).current

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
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
      <RankingList tourneyHeaderData={tourneyHeaderData} openTableWithUserId={openTableWithUserId} />
    )
  }, [openTableWithUserId, selectedTab, tourneyHeaderData])

  const PrizeListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.PRIZE) {
      return null
    }
    return (
      <PrizeList tourneyLobby={tourneyHeaderData.tourneyLobby} multiDayFinalLevelMsg={multiDayFinalLevelMsg} />
    )
  }, [multiDayFinalLevelMsg, selectedTab, tourneyHeaderData.tourneyLobby])

  const TableListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.TABLES) {
      return null
    }
    return (
      <TableList table={tourneyHeaderData.table} openTableWithRoomId={openTableWithRoomId} tourneyLobby={tourneyHeaderData.tourneyLobby} />
    )
  }, [openTableWithRoomId, selectedTab, tourneyHeaderData.table, tourneyHeaderData.tourneyLobby])

  const BlindListTabData = useMemo(() => {
    if (selectedTab !== TAB_ITEMS.BLINDS) {
      return null
    }
    return (
      <BlindList tourneyLobby={tourneyHeaderData.tourneyLobby} />
    )
  }, [selectedTab, tourneyHeaderData.tourneyLobby])

  const TourneyHeaderData = useMemo(() => (
    <TourneyHeader tourneyDetails={tourneyHeaderData.tourneyLobby} table={tourneyHeaderData.table} multiDayFinalLevelMsg={multiDayFinalLevelMsg} />
  ), [multiDayFinalLevelMsg, tourneyHeaderData.table, tourneyHeaderData.tourneyLobby])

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
              <Reanimated.View style={[styles.Container, animatedStyle]}>
                {TourneyHeaderData}
                <View style={styles.BottomContainer}>
                  {MiniTourneyTabs}
                  {RankingListTabData}
                  {PrizeListTabData}
                  {TableListTabData}
                  {BlindListTabData}
                </View>
              </Reanimated.View>
            </View>
          )}
    </SwipeModal>
  )
}))

PokerModalMiniTourneyV2.displayName = 'PokerModalMiniTourneyV2'

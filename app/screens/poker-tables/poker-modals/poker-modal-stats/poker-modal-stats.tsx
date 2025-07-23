import React, { forwardRef, JSX, memo, Ref, useImperativeHandle, useRef, useState, useMemo, useCallback } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomTouchableOpacity, LoadProgressV2, SwipeModal, SwipeModalRef } from '@components'
import { AppHaptics } from '@utils'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './poker-modal-stats.styles'
import {
  HeaderComponentProps,
  InitialStatsData,
  PokerModalStatsProps,
  PokerModalStatsRef,
  StatsDataRef,
  TAB_ITEMS
} from './poker-modal-stats.props'
import { PokerModalStatsTableSpecifications } from './components/poker-modal-stats-table-specifications'
import { PokerModalStatsGameResults } from './components/poker-modal-stats-game-results'
import { GameState } from '@services'

const Loader = (): React.JSX.Element => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} showLoaderText={false} />
  </View>
)

const HeaderContainer = (props: HeaderComponentProps): JSX.Element => {
  const { selectedTab, onPress, isNew } = props
  const TABS = [{ name: TAB_ITEMS.GAME_RESULTS }, { name: TAB_ITEMS.TABLE_SPECIFICATIONS, isTabNew: true }]

  const StatsTabs = useMemo(
    () => (
      <View style={styles.TabContainer}>
        {Object.values(TABS).map((item) => (
          <CustomTouchableOpacity key={`stats-modal-${item.name}`} onPress={() => onPress(item.name)} style={styles.TabBar} activeOpacity={1}>
            <View style={[styles.TabLabelContainer, selectedTab === item.name ? styles.ActiveTabBar : {}]}>
              <View style={styles.TabLabelTextContainer}>
                <CustomFastText style={styles.TabLabelText}>{item.name}</CustomFastText>
                {isNew && item.isTabNew ? <View style={styles.RedDot} /> : null}
              </View>
            </View>
          </CustomTouchableOpacity>
        ))}
      </View>
    ),
    [selectedTab, onPress]
  )

  return (
    <View style={styles.HeaderContainer}>
      <View style={styles.HeaderTabsContainer}>{StatsTabs}</View>
    </View>
  )
}

export const PokerModalStats = memo(
  forwardRef((props: PokerModalStatsProps, ref: Ref<PokerModalStatsRef>) => {
    const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.GAME_RESULTS)
    const store = useStores()
    const { commonModal } = props.componentsRef

    const table = store.PokerTables?.activeTable as PokerTableType
    const gameState = table?.c?.gameState as GameState
    const displayNewDot = selectedTab !== TAB_ITEMS.TABLE_SPECIFICATIONS && store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled
      && (
        (store.AppStateStore?.showNewEvConfig && gameState?.ngeGameConfig?.upperThresholdPotEv)
        ||
        (store.AppStateStore?.showNewIRitConfig && gameState?.ngeGameConfig?.upperThresholdPotRit)
      )
      && new Date(store.AppStaticConfigStore?.newEvIRitConfig?.newSpecsDeadlineDate).getTime() >= Date.now()

    const [isVisible, setIsVisible] = useState<boolean>(false)
    const [data, setData] = useState<StatsDataRef>(InitialStatsData)

    const gameStatsModalRef = useRef<SwipeModalRef>(null)
    const isModalOpen = useRef<boolean>(false)
    const statsData = useRef<StatsDataRef | null>(null)

    const onTabPress = useRef((): void => {
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    }).current

    const onPress = useCallback((tab: TAB_ITEMS): void => {
      setSelectedTab(tab)
      onTabPress()
    }, [onTabPress])

    const putData = useRef((): void => {
      if (isModalOpen.current && statsData.current) {
        setData(statsData.current)
      }
    }).current

    const getData = useRef(async (): Promise<void> => {
      const table = store.PokerTables.activeTable as PokerTableType
      if (table?.connected) {
        const gameState = table?.c?.gameState || {}
        const { gameBigBlind } = gameState as GameState
        const _table = table.newGameEngine ? table : table.c
        const { userProfitLossList, userTotalCount = 0 } = await _table.getProfitLossDetails()
        const roomId = table?.roomId || 0

        statsData.current = {
          userTotalCount: userTotalCount || userProfitLossList?.length || 0,
          userProfitLossList,
          gameBigBlind,
          roomId,
          loaded: true,
          isStackBB: table?.isStackBB
        }
      }
      putData()
    }).current

    const show = useRef((): void => {
      setIsVisible(true)
      getData()
    }).current

    const hide = useRef((): void => {
      gameStatsModalRef.current?.hide()
    }).current

    const onModalHide = useRef((): void => {
      setSelectedTab(TAB_ITEMS.GAME_RESULTS)
      setIsVisible(false)
      setData(InitialStatsData)
      isModalOpen.current = false
      statsData.current = null
    }).current

    const onModalShow = useRef((): void => {
      isModalOpen.current = true
      putData()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const onAntiBankingInfoIconPress = useRef((): void => {
      commonModal?.current?.show({
        message: translate('pokerTable.antiBankingInfo'),
        header: translate('pokerTable.antiBankingHeader'),
        note: translate('pokerTable.unfairPolicyInfo'),
        buttons: [
          { label: 'Understood', handler: (): void => commonModal?.current?.hide(), customStyle: { backgroundColor: colors.palette.green04 } }
        ],
        leftAlign: true
      })
    }).current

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
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
        animatedContainerStyle={styles.MainContainer}
        modalStyle={styles.Modal}
        renderContent={true}
        onModalHide={onModalHide}
        onModalShow={onModalShow}
      >
        {!data.loaded
          ? (
            <Loader />
          )
          : (
            <View style={styles.StatsContainer}>
              <HeaderContainer onPress={onPress} selectedTab={selectedTab} isNew={displayNewDot as boolean} />
              {selectedTab === TAB_ITEMS.GAME_RESULTS
                ? (
                  <PokerModalStatsGameResults data={data} />
                )
                : selectedTab === TAB_ITEMS.TABLE_SPECIFICATIONS
                  ? (
                    <PokerModalStatsTableSpecifications
                      onAntiBankingInfoIconPress={onAntiBankingInfoIconPress}
                      sharedComponents={props.componentsRef}
                    />
                  )
                  : null}
            </View>
          )}
      </SwipeModal>
    )
  })
)

PokerModalStats.displayName = 'PokerModalStats'

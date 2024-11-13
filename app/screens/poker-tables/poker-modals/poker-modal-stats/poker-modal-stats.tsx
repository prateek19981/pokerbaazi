import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomFastText, CustomTouchableOpacity, SwipeModal, SwipeModalRef } from '@components'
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
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const HeaderContainer = (props: HeaderComponentProps) => {
  const { selectedTab, onPress } = props
  const TABS = [TAB_ITEMS.GAME_RESULTS, TAB_ITEMS.TABLE_SPECIFICATIONS]

  const StatsTabs = useMemo(
    () => (
      <View style={styles.TabContainer}>
        {Object.values(TABS).map((item) => (
          <CustomTouchableOpacity key={`stats-modal-${item}`} onPress={() => onPress(item)} style={styles.TabBar} activeOpacity={1}>
            <View style={[styles.TabLabelContainer, selectedTab === item ? styles.ActiveTabBar : {}]}>
              <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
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

    const [isVisible, setIsVisible] = useState<boolean>(false)
    const [data, setData] = useState<StatsDataRef>(InitialStatsData)

    const gameStatsModalRef = useRef<SwipeModalRef>(null)
    const isModalOpen = useRef<boolean>(false)
    const statsData = useRef<StatsDataRef | null>(null)

    const onTabPress = useRef(() => {
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    }).current

    const onPress = (tab: TAB_ITEMS): void => {
      setSelectedTab(tab)
      onTabPress()
    }

    const putData = useRef(() => {
      if (isModalOpen.current && statsData.current) {
        setData(statsData.current)
      }
    }).current

    const getData = useRef(async () => {
      const table = store.PokerTables.activeTable as PokerTableType
      if (table?.connected) {
        const gameState = table?.c?.gameState || {}
        const { gameBigBlind, userSeats } = gameState as GameState
        const _table = table.newGameEngine ? table : table.c
        const { userProfitLossList, userTotalCount = 0 } = await _table.getProfitLossDetails()
        userProfitLossList.forEach((item) => {
          const user = userSeats.find((user) => user.username === item.username)
          if (user) {
            item.avatarId = user.avatarId
            item.avatarExternalImage = user.avatarExternalImage
            item.activeAvatar = user.activeAvatar
          }
        })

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

    const show = useRef(() => {
      setIsVisible(true)
      getData()
    }).current

    const hide = useRef(() => {
      gameStatsModalRef.current?.hide()
    }).current

    const onModalHide = useRef(() => {
      setSelectedTab(TAB_ITEMS.GAME_RESULTS)
      setIsVisible(false)
      setData(InitialStatsData)
      isModalOpen.current = false
      statsData.current = null
    }).current

    const onModalShow = useRef(() => {
      isModalOpen.current = true
      putData()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const onAntiBankingInfoIconPress = useRef(() => {
      commonModal?.current?.show({
        message: translate('pokerTable.antiBankingInfo'),
        header: translate('pokerTable.antiBankingHeader'),
        note: translate('pokerTable.unfairPolicyInfo'),
        buttons: [
          { label: 'Understood', handler: () => commonModal?.current?.hide(), customStyle: { backgroundColor: colors.palette.green04 } }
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
              <HeaderContainer onPress={onPress} selectedTab={selectedTab} />
              {selectedTab === TAB_ITEMS.GAME_RESULTS
                ? (
                  <PokerModalStatsGameResults data={data} />
                )
                : selectedTab === TAB_ITEMS.TABLE_SPECIFICATIONS
                  ? (
                    <PokerModalStatsTableSpecifications onAntiBankingInfoIconPress={onAntiBankingInfoIconPress} />
                  )
                  : null}
            </View>
          )}
      </SwipeModal>
    )
  })
)

PokerModalStats.displayName = 'PokerModalStats'

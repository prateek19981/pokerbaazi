import React, { JSX, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { PokerTableType, useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, delay, images } from '@utils'
import { Logger } from '@services'
import { colors } from '@theme'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'

import { MiniTourneyData, TAB_ITEMS } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

interface ITableInfo {
  id: string
  roomId: number
  serverId: number
  tourneyId: number
  gameType: number
  lobbyId: number
  serverUrl: string
  gameId: number
  maxPlayers: number
  numberOfSeats: number
  success: boolean
}

interface IMiniTourneyProps {
  miniTourneyData: MiniTourneyData
  onHide: () => void
}

export const PokerModalMiniTourney: React.FC<IMiniTourneyProps> = (props: IMiniTourneyProps) => {

  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.RANKING)

  const { onHide, miniTourneyData } = props

  const store = useStores()
  const table = store.PokerTables.activeTable as PokerTableType
  const navigation = useNavigation()

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList,
    isAddOnAvailable,
    gameLevel,
    clubbedPrizeList
  } = miniTourneyData.gameMiniTourney || { }

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const onTablePress = useRef(async (tableId: string | undefined) => {
    const isOpenTable = store.PokerTables.openTablesRoomIds.includes(tableId)
    if (isOpenTable) {
      onHide()
    } else {
      const result: { data: ITableInfo; success: boolean } = await (table as PokerTableView)?.c?.spectateTourneyTable(Number(tableId), 2, store.AuthStore.userNickname)

      const { data: tableInfo, success } = result
      if (success) {
        if (tableInfo && Number(tableInfo.maxPlayers) <= 8) {
          if (store.PokerTables.canJoinTables) {
            onHide()
            await delay(200)
            navigation.navigate('PokerTableMain', { openTableIds: [tableInfo], disableAnimation: true })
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

  const MiniTourneyTabs: JSX.Element = useMemo(() => {
    Logger.log(`PokerModalMiniTourney::MiniTourneyTabs - selectedTab: ${selectedTab}`)

    const TABS = [TAB_ITEMS.RANKING, TAB_ITEMS.PRIZE, TAB_ITEMS.TABLES, TAB_ITEMS.BLINDS]
    return (
      <>
        <View style={styles.TabsContainer}>
          {Object.values(TABS).map((item) => <CustomTouchableOpacity key={`mini-tourney-tab-${item}`} onPress={() => onPress(item)} style={styles.TabBar} activeOpacity={1}>
            <View style={styles.TabLabelContainer} >
              <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
            </View>
            <View style={[styles.ActiveTabIndicator, { backgroundColor: selectedTab === item ? colors.palette.blueE7 : colors.modalHeaderBackgroundColor }]} />
          </CustomTouchableOpacity>
          )}
        </View>
      </>
    )
  }, [onPress, selectedTab])

  const SelectedTabData: JSX.Element|null = useMemo(() => {
    Logger.log(`PokerModalMiniTourney::SelectedTabData - miniTourneyData: ${JSON.stringify(miniTourneyData)}`)
    switch (selectedTab) {
      case TAB_ITEMS.PRIZE:
        return <PrizeList clubbedPrizeList={clubbedPrizeList} playerEntriesList={playerEntriesList} />
      case TAB_ITEMS.TABLES:
        return <TableList tableList={tableList} onTablePress={onTablePress} />
      case TAB_ITEMS.BLINDS:
        return (
          <BlindList
            stakeDetails={miniTourneyData.gameTourneyStakeDetails}
            currentLevel={tourneyDetails?.currentLevel}
            rebuyEndLevel={miniTourneyData.rebuyEndLevel}
          />
        )
      case TAB_ITEMS.RANKING:
        return (
          <RankingList
            isBounty={tourneyDetails?.isBounty}
            playerEntriesList={playerEntriesList}
            lateRegAvailable={tourneyDetails?.lateRegAvailable}
            prizeList={prizeList}
            winnerList={winnerList}
            remainingPlayers={tourneyDetails?.remainingPlayers}
            status={tourneyDetails?.status}
            onTablePress={onTablePress}
            startingStake={tourneyDetails?.startingStake}
          />
        )
      default:
        return null
    }
  }, [selectedTab, miniTourneyData])

  if (selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <View style={styles.FlexOne}>
      {!miniTourneyData.loaded
        ? <Loader />
        : <>
          <View style={styles.InsetTopView}/>
          {!miniTourneyData.error
            ? (
              <View style={styles.Container}>
                <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel}/>
                <View style={styles.BottomContainer}>
                  {MiniTourneyTabs}
                  {SelectedTabData}
                </View>
              </View>
            )
            : (
              <GenericErrorLottie
                containerStyle={styles.LottieError}
                detail={translate('pokerTable.miniTourneyFailed')}
                lottieSource={images.image_no_results}
                isLottie={false}
                isImage={true}
              />
            )
          }
        </>
      }
    </View>
  )
}

PokerModalMiniTourney.displayName = 'PokerModalMiniTourney'

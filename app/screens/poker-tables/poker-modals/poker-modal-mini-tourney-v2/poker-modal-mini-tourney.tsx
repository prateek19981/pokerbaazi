import React, { useMemo, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, delay, images } from '@utils'
import { Logger } from '@services'
import { colors } from '@theme'

import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'

import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { PrizeList } from './components/prize-list/prize-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'

import { TAB_ITEMS } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { observer } from 'mobx-react-lite'

interface IMiniTourneyV2Props {
  tourneyLobby: React.RefObject<TTourneyDetailsV2Type>
  onHide: () => void
}

export const PokerModalMiniTourneyV2: React.FC<IMiniTourneyV2Props> = observer((props: IMiniTourneyV2Props) => {

  const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.RANKING)
  const store = useStores()

  const { onHide, tourneyLobby } = props

  const navigation = useNavigation()

  const onTabPress = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onPress = useRef((tab: TAB_ITEMS) => {
    setSelectedTab(tab)
    onTabPress()
  }).current

  const onTablePress = useRef(async (tableId: string) => {
    const isOpenTable = store.PokerTables.openTablesRoomIds.includes(tableId)
    if (isOpenTable) {
      onHide()
    } else {
      // get data from NGE tourney lobby
      const tourneyTable = tourneyLobby?.current?.observeTable(tableId)
      const result: { success: boolean; data: ObjectType | null } = { success: false, data: null }
      if (tourneyTable) {
        result.success = true
        result.data = tourneyTable
      }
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

  const MiniTourneyTabs = useMemo(() => {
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

  const SelectedTabData = useMemo(() => {
    switch (selectedTab) {
      case TAB_ITEMS.PRIZE:
        tourneyLobby.current?.getPrizeList()
        return <PrizeList clubbedPrizeList={tourneyLobby?.current?.clubbedPrizeList ?? []} playerEntriesList={tourneyLobby?.current?.playerEntriesList ?? []} />
      case TAB_ITEMS.TABLES:
        tourneyLobby.current?.getTableList()
        return <TableList tableList={tourneyLobby?.current?.tableList} onTablePress={onTablePress} />
      case TAB_ITEMS.BLINDS:
        return (
          <BlindList
            stakeDetails={tourneyLobby?.current?.stakeDetails ?? []}
            currentLevel={tourneyLobby?.current?.currentLevel ?? ''}
            rebuyEndLevel={tourneyLobby?.current?.rebuyEndLevel ?? 0}
          />
        )
      case TAB_ITEMS.RANKING:
        tourneyLobby.current?.getRankList()
        tourneyLobby.current?.getWinnerList()
        return (
          <RankingList
            isBounty={tourneyLobby?.current?.isBounty || false}
            playerEntriesList={tourneyLobby?.current?.playerEntriesList}
            lateRegAvailable={tourneyLobby?.current?.lateRegAvailable}
            prizeList={tourneyLobby?.current?.prizeList}
            winnerList={tourneyLobby?.current?.winnerList}
            remainingPlayers={tourneyLobby?.current?.remainingPlayers}
            status={tourneyLobby?.current?.status}
            onTablePress={onTablePress}
            startingStake={tourneyLobby?.current?.startingStake}
          />
        )
      default:
        return null
    }
  }, [selectedTab])

  if (selectedTab === TAB_ITEMS.NONE) {
    return null
  }

  return (
    <View style={styles.FlexOne}>
      <View style={styles.InsetTopView}/>
      {tourneyLobby.current?.success
        ? (
          <View style={styles.Container}>
            <TourneyHeader tourneyDetails={tourneyLobby?.current} />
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
    </View>
  )
})

PokerModalMiniTourneyV2.displayName = 'PokerModalMiniTourneyV2'

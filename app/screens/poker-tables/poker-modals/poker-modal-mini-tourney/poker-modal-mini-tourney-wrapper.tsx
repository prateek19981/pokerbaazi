import React, { forwardRef, useImperativeHandle, useRef, useState, JSX, Ref } from 'react'

import { ModalType, SwipeModal, SwipeModalRef } from '@components'
import { PokerTableType, useStores } from '@models'
import { Device } from '@utils'

import { InitialMiniTourneyData, MiniTourneyData, PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { PokerModalMiniTourney } from './poker-modal-mini-tourney'
import { PokerModalMiniTourneyV2 } from '../poker-modal-mini-tourney-v2/poker-modal-mini-tourney'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { ActivityIndicator, View } from 'react-native'
import { colors } from '@theme'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { GameState, Logger } from '@services'

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export interface MiniTourneyRef {
  show: () => void
  hide: () => void
}

export const PokerModalMiniTourneyWrapper = forwardRef((_props: PokerModalMiniTourneyProps, ref: Ref<MiniTourneyRef>) => {

  const pokerMiniTourneyModalRef = useRef<SwipeModalRef>(null)
  const store = useStores()
  let table = store.PokerTables.activeTable as PokerTableType
  const [visible, setVisible] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const tourneyLobby = useRef<TTourneyDetailsV2Type | null>(null)
  const isModalOpen = useRef<boolean>(false)
  const miniTourneyDataRef = useRef<MiniTourneyData | null>(null)
  const [miniTourneyData, setMiniTourneyData] = useState<MiniTourneyData>(InitialMiniTourneyData)

  const putData = useRef(() => {
    Logger.log(`PokerModalMiniTourney::putData - isModalOpen: ${isModalOpen.current}, miniTourneyDataRef: ${JSON.stringify(miniTourneyDataRef.current)}`)
    if (isModalOpen.current && miniTourneyDataRef.current) {
      setMiniTourneyData(miniTourneyDataRef.current)
    }
  }).current

  const getData = useRef(async () => {
    Logger.log(`PokerModalMiniTourney::getData - activeTable: ${table}`)

    try {
      const { tourneyId = 0, gameType = 1 } = table || {}
      Logger.log(`PokerModalMiniTourney::getData - gameType: ${gameType}, tourneyId: ${tourneyId}`)
      const gameMiniTourney = await (table as PokerTableView)?.c.getTourneyDetails(Number(tourneyId), Number(gameType))
      const gameState: GameState = table?.c.gameState
      if (gameMiniTourney?.success) {
        const rebuyEndLevel: number = gameState?.rebuyEndLevel || 0
        const gameTourneyStakeDetails = gameState?.gameTourneyStakeDetails || []

        miniTourneyDataRef.current = {
          loaded: true,
          gameMiniTourney: gameMiniTourney.data,
          gameTourneyStakeDetails,
          rebuyEndLevel,
          roomId: table?.roomId,
          error: false
        }
      } else {
        miniTourneyDataRef.current = { ...InitialMiniTourneyData, loaded: true, roomId: table?.roomId, error: true }
      }
      setLoading(false)
      putData()

    } catch (error) {
      Logger.error('PokerModalMiniTourney::getData - error', error)
      miniTourneyDataRef.current = { ...InitialMiniTourneyData, loaded: true, roomId: table?.roomId, error: true }
      putData()
    }
  }).current

  const show = useRef(async () => {
    setLoading(true)
    setVisible(true)
    table = store.PokerTables.activeTable as PokerTableType
    Logger.log(`PokerModalMiniTourney::show - activeTable: ${table}`)
    if (table.newGameEngine) {
      Logger.log(`PokerModalMiniTourney::show: newGameEngine - activeTable: ${table}`)
      tourneyLobby.current = await (table as PokerTableViewNew).getTourneyLobby()
      await Promise.all([
        new Promise((resolve) => tourneyLobby.current?.getTourneyDetails().then(resolve)),
        new Promise((resolve) => tourneyLobby.current?.getTableList().then(resolve)),
        new Promise((resolve) => tourneyLobby.current?.getRankList().then(resolve)),
        new Promise((resolve) => tourneyLobby.current?.getPrizeList().then(resolve))
      ])
      Logger.log(`PokerModalMiniTourney::show: newGameEngine - activeTable: ${tourneyLobby.current}`)
      setLoading(false)
    } else {
      getData()
    }
  }).current

  const hide = useRef(() => {
    setVisible(false)
  }).current

  const onModalShow = useRef(() => {
    isModalOpen.current = true
    putData()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      isVisible={visible}
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      onBackdropPress={hide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      onModalShow={onModalShow}
      onModalHide={hide}
      enableSwipe={Device.isIOS}
      modalType={ModalType.REANIMATED}
    >
      {loading
        ? <Loader />
        : table && table?.newGameEngine
          ? <PokerModalMiniTourneyV2 tourneyLobby={tourneyLobby} onHide={hide} />
          :
          <PokerModalMiniTourney miniTourneyData={miniTourneyData} onHide={hide} />
      }
    </SwipeModal>
  )
})

PokerModalMiniTourney.displayName = 'PokerModalMiniTourney'

import React, { forwardRef, useImperativeHandle, useRef, useState, JSX, Ref } from 'react'

import { ModalType, SwipeModal, SwipeModalRef } from '@components'
import { useStores } from '@models'
import { Device } from '@utils'

import { InitialMiniTourneyData, MiniTourneyData, PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { PokerModalMiniTourney } from './poker-modal-mini-tourney'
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

  const store = useStores()
  const [visible, setVisible] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [miniTourneyData, setMiniTourneyData] = useState<MiniTourneyData>(InitialMiniTourneyData)

  const pokerMiniTourneyModalRef = useRef<SwipeModalRef>(null)
  const isModalOpen = useRef<boolean>(false)
  const miniTourneyDataRef = useRef<MiniTourneyData | null>(null)

  const putData = useRef(() => {
    Logger.log(`PokerModalMiniTourney::putData - isModalOpen: ${isModalOpen.current}, miniTourneyDataRef: ${JSON.stringify(miniTourneyDataRef.current)}`)
    if (isModalOpen.current && miniTourneyDataRef.current) {
      setMiniTourneyData(miniTourneyDataRef.current)
    }
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables?.activeTable as PokerTableView
    Logger.log(`PokerModalMiniTourney::getData - activeTable: ${table}`)

    try {
      const { tourneyId = 0, gameType = 1 } = table || {}
      Logger.log(`PokerModalMiniTourney::getData - gameType: ${gameType}, tourneyId: ${tourneyId}`)
      const gameMiniTourney = await table?.c.getTourneyDetails(Number(tourneyId), Number(gameType))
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

  const show = useRef(() => {
    setLoading(true)
    setVisible(true)
    getData()
  }).current

  const hide = useRef(() => {
    pokerMiniTourneyModalRef.current?.hide()
  }).current

  const onModalShow = useRef(() => {
    isModalOpen.current = true
    putData()
  }).current

  const onModalHide = useRef(() => {
    isModalOpen.current = false
    setVisible(false)
    setLoading(false)
    setMiniTourneyData(InitialMiniTourneyData)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!visible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalMiniTourney'}
      ref={pokerMiniTourneyModalRef}
      onBackdropPress={hide}
      onModalShow={onModalShow}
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
      enableSwipe={Device.isIOS}
      modalType={ModalType.REANIMATED}
    >
      {loading
        ? <Loader />
        : <PokerModalMiniTourney miniTourneyData={miniTourneyData} onHide={hide} />
      }
    </SwipeModal>
  )
})

PokerModalMiniTourney.displayName = 'PokerModalMiniTourney'

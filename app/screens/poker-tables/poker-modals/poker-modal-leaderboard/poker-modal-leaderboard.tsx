import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-leaderboard.styles'
import { LeaderboardInfoType2 } from '../../../../screens/drawer-leaderboard/leaderboard-info-type2'
import {
  InitialLeaderboardData,
  LeaderboardData,
  PokerModalLeaderboardProps,
  PokerModalLeaderboardRef,
} from './poker-modal-leaderboard.props'
import { colors } from '@theme'
import { Device } from '@utils'

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export const PokerModalLeaderboard = forwardRef((props: PokerModalLeaderboardProps, ref: Ref<PokerModalLeaderboardRef>) => {

  const leaderboardModalRef = useRef(null)
  const [data, setData] = useState<LeaderboardData>(InitialLeaderboardData)
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const leaderboardModalData = useRef<LeaderboardData>(null)

  const { leaderboardId, groupId } = data?.leaderboardData || {}

  const onModalShow = useRef(async () => {
    setData(leaderboardModalData.current)
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setData(InitialLeaderboardData)
  }).current

  const hide = useRef(() => {
    leaderboardModalRef.current?.hide()
  }).current

  const show = useRef((data: LeaderboardData) => {
    leaderboardModalData.current = data
    setIsVisible(true)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      tag={'PokerModalLeaderboard'}
      ref={leaderboardModalRef}
      onBackdropPress={hide}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      showHeader={false}
      enableSwipe={Device.isIOS}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
      modalType={ModalType.REANIMATED}
    >
      {!data.leaderboardData
        ? <Loader />
        : <View style={styles.LeaderboardContainer}>
            {leaderboardId ? (
              <LeaderboardInfoType2
                gameType={data?.isTourney ? 'tournament' : 'cash'}
                groupId={groupId}
                startDate={data?.leaderboardData?.startDate * 1000}
                overrideParams={[{ key: 'leaderboard_id', value: leaderboardId }]}
                closeModal={hide}
              />
            ) : null}
          </View>
      }
    </SwipeModal>
  )
})

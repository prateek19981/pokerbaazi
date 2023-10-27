import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomLottieView, CustomTouchableOpacity } from '@components'
import { AppHaptics, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-top-up-button.styles'
import topUpLottie from './assets/top-up-lottie.json'

interface TableTopUpButtonProps {
  table: PokerTableView | PokerTableViewNew
  sharedComponents: SharedComponentsRef
}

export interface TableTopUpButtonRef {
  topUpSuccess?: () => void
}

export const TableTopUpButton = observer(forwardRef((props: TableTopUpButtonProps, ref: Ref<TableTopUpButtonRef>) => {
  const store = useStores()

  const { table, sharedComponents } = props

  const [lottieSource, setLottieSource] = useState(undefined)
  const lottieRef = useRef<CustomLottieView>(null)

  const handleOpenTopUp = useRef(() => {
    const { gameState } = table.c

    trackCustomEventFirebase(TRACK_EVENTS.GAME_TOPUP_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (table?.isZoom && table?.userKickedOut) {
      table.reJoinTable()
    } else {
      sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(table.c.gameState)
    }

  }).current

  const topUpSuccess = useRef(() => {
    setLottieSource(topUpLottie)
  }).current

  const onAnimationFinish = useRef(() => {
    setLottieSource(undefined)
  }).current

  useImperativeHandle(ref, () => ({ topUpSuccess }))

  if (
    table?.isTableClosed ||
    table?.isTourney ||
    table?.isTutorial ||
    !table?.userSeated ||
    table?.isTableAllInFold
  ) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp} testID='game-table-top-up-button'>
        {lottieSource ? <CustomLottieView ref={lottieRef} source={lottieSource} style={styles.TopUpLottie} containerStyle={styles.TopUpLottieContainer} autoPlay={true} loop={false} speed={1.5} onAnimationFinish={onAnimationFinish}/> : null}
        <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} resizeMode={'contain'} />
      </CustomTouchableOpacity>
    )
  }
}))

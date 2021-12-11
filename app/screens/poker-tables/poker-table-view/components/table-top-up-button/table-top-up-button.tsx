import React, { useRef } from 'react'
import { TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { CustomImage } from '@components'
import { AppHaptics, images, trackCustomEvent } from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-top-up-button.styles'
import { translate } from '@translate'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
  gameState: any
}

export const TableTopUpButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { table, sharedComponents, gameState } = props

  const handleOpenTopUp = useRef(() => {

    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.gameTopupShortcutClicked`),
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState.state?.gameBigBlind,
        gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
        isFreeRollTourney: gameState.state?.isFreeRollTourney,
        isPracticeGame: gameState.state?.isPracticeGame,
        isPrivateTable: gameState.state?.isPrivateTable,
        isSng: gameState.state?.isSng,
        isTournament: gameState.state?.isTourney
      },
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(gameState)

  }).current

  if (!gameState.state?.isTourney && table?.userSeated) {
    return (
      <TouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp}>
        <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} />
      </TouchableOpacity>
    )
  }

  return null

})

import React, { useRef, useState, useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS, getGameListType } from '@utils'

import { styles } from './table-info-button.styles'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { translate } from '@translate'
import { GameVariants, GAME_ID, LOBBY_ID } from '@constants'
import { PokerModalTableInfo } from '../../../poker-modals/poker-modal-table-info/poker-modal-table-info'
import { useStores } from '@models'

interface TableInfoButtonProps {
  table: PokerTableViewNew
}

export const TableInfoButton: React.FunctionComponent<TableInfoButtonProps> = observer((props) => {
  const { table } = props
  const commonModalRef = useRef(null)
  const store = useStores()
  const [showTarget, setShowTarget] = useState(0)
  const { personalisedTargets, getActiveTargetOnTable } = store.UserStore

  async function calculateAndRenderMilestone () {
    const targetId = getActiveTargetOnTable(table.roomId)
    const activeTargets = personalisedTargets?.activeTargets
    const activeTarget = activeTargets.find(target => target.targetId === targetId)

    activeTarget && setShowTarget(1)
  }

  const handleOpenInfoButtonModal = useRef(() => {
    const gameState = table?.c?.gameState
    trackEventCleverTap(TRACK_EVENTS.SUPER_HOLDEM_INFO_BUTTON, store.AuthStore, {
      hand_id: gameState?.gameHandId,
      table_id: table.roomId,
      gameType: GameVariants[table.gameId],
      listType: getGameListType(gameState)
    })
    commonModalRef.current?.show({
      header: translate('pokerTable.superHoldemHeader'),
      message: [
        {
          image: images['image_super_rule_1'],
          text: translate('pokerTable.superRule1')
        },
        {
          image: images['image_super_rule_2'],
          text: translate('pokerTable.superRule2')
        }
      ],
      note: translate('pokerTable.superNote'),
      imageRatio: 2,
      imageWidth: 100,
      imageHeight: 70,
      leftAlign: true,
      buttons: [
        { label: 'Okay', handler: () => commonModalRef.current?.hide() },
      ],
    })
  }).current

  useEffect(() => {
    if (table.isReady && table.userSeated) {
      calculateAndRenderMilestone()
    }
  }, [personalisedTargets, table.userSeated])

  if (table.gameId === GAME_ID.SUPER_HOLD_EM && table.lobbyId !== LOBBY_ID.ALL_IN_OR_FOLD) {
    return (<>
        <PokerModalTableInfo ref={commonModalRef} />
      <CustomTouchableOpacity style={[styles.TableInfoButton, showTarget ? styles.BottomPosition : styles.TopPosition]} onPress={handleOpenInfoButtonModal}>
        <CustomImage source={images['image_table_info']} style={styles.InfoIcon} />
      </CustomTouchableOpacity>
      </>
    )
  } else {
    return null
  }
})

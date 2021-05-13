import React, { MutableRefObject, useCallback } from 'react'
import { useStores } from '@models'
import { CustomImage } from '@components'
import { TouchableOpacity } from 'react-native'
import { images } from '@utils'
import { observer } from 'mobx-react-lite'
import { styles } from './table-top-up.styles'
import * as Haptics from 'expo-haptics'
import { useGameState } from '../../../poker-table-main/poker-table-main-state'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Sentry } from '@services'

interface TableTopUpProps {
  topUpRef: MutableRefObject<{ show: (arg) => void }>
  table: PokerTableView
  gameState
}

export const TableTopUp: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { topUpRef, table, gameState } = props

  const handleOpenTopUp = useCallback(() => {
    store.PokerTables.isVibrationSelected && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()

    const gameState = useGameState(table?.roomId)
    if (!topUpRef?.current) {
      Sentry.log(`Screen: table-top-up, method: handleOpenTopUp, ref: topUpRef, refValue: ${topUpRef}`)
    }
    topUpRef.current && topUpRef.current.show(gameState)
  }, [])

  const showTopUpButton = !gameState.state.isTourney && table?.userSeated

  return (
    <>
      {showTopUpButton
        ? <TouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp}>
          <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} />
        </TouchableOpacity>
        : null
      }
    </>
  )
})

import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-bonus-button-styles'
import { Device } from '@baazi-games/rn-utils-device'
import { LOBBY_ID } from '@constants'

interface TableFTDBonusButtonProps {
  table: PokerTableView
  gameState: any
}

export const TableFTDBonusButton = observer((props: TableFTDBonusButtonProps) => {
  const { table, gameState } = props
  const navigation = useNavigation()
  const store = useStores()
  const { ftdBonusAmount } = store.CashierStore

  const handlePress = useCallback(() => {
    navigation.navigate('FTDBonusDetails', {
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  }, [])

  const isAllowedGameType = !gameState?.isTourney && !gameState?.isSng && !gameState?.isPracticeGame && !gameState?.isFreeRollTourney

  if (!Device.isFull || !ftdBonusAmount || !isAllowedGameType || table.isTableClosed || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableBonusButton} onPress={handlePress}>
        <CustomImage source={images['released_bonus']} style={styles.BonusIcon} />
      </CustomTouchableOpacity>
    )
  }

})

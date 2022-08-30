import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'
import { Pressable } from 'react-native'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { images } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-bonus-button-styles'
import { Device } from '@baazi-games/rn-utils-device'

interface TableFTDBonusButtonProps {
  table: PokerTableView
}

export const TableFTDBonusButton = observer((props: TableFTDBonusButtonProps) => {
  const { table } = props
  const gameState = table.c.gameState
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

  if (!Device.isFull || !ftdBonusAmount || !isAllowedGameType || table.isTableClosed) {
    return null
  } else {
    return (
      <Pressable style={styles.TableBonusButton} onPress={handlePress}>
        <CustomFastImage source={images['released_bonus']} style={styles.BonusIcon} />
      </Pressable>
    )
  }

})

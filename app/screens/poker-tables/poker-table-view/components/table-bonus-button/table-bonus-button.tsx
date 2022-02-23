import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-bonus-button-styles'

interface TableFTDBonusButtonProps {
  table: PokerTableView
  gameState: any
}

export const TableFTDBonusButton = observer((props: TableFTDBonusButtonProps) => {
  const { gameState } = props
  const navigation = useNavigation()
  const store = useStores()
  const { ftdBonusAmount } = store.CashierStore

  const handlePress = useCallback(() => {
    navigation.navigate('FTDBonusDetails', {
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  }, [])

  const isAllowedGameType = !gameState.state?.isTourney && !gameState.state?.isSng && !gameState.state?.isPracticeGame && !gameState.state?.isFreeRollTourney

  if (!ftdBonusAmount && isAllowedGameType) {
    return (
      <CustomTouchableOpacity style={styles.TableBonusButton} onPress={handlePress}>
        <CustomImage source={images['released-bonus']} style={styles.BonusIcon} />
      </CustomTouchableOpacity>
    )
  }

  return null
})

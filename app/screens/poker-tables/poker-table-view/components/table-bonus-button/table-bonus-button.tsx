import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import { getImage } from '@assets'
import { Device } from '@utils'

import { styles } from './table-bonus-button-styles'

interface TableFTDBonusButtonProps {
  table: PokerTableType
}

export const TableFTDBonusButton = observer((props: TableFTDBonusButtonProps) => {
  const { table } = props
  const navigation = useNavigation()
  const store = useStores()
  const { ftdBonusAmount } = store.CashierStore || {}

  const handlePress = useCallback(() => {
    navigation.navigate('FTDBonusDetails', {
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  }, [])

  const isAllowedGameType = !table.c.gameState?.isTourney && !table.c.gameState?.isSng && !table.c.gameState?.isPracticeGame && !table.c.gameState?.isFreeRollTourney

  if (!Device.isFull || !ftdBonusAmount || !isAllowedGameType || table.isTableClosed || table.isTutorial || table.isTourney) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableBonusButton} onPress={handlePress}>
        <CustomImage source={getImage('released_bonus')} style={styles.BonusIcon} />
      </CustomTouchableOpacity>
    )
  }

})

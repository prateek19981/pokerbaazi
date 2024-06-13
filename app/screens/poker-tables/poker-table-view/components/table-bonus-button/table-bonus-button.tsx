import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-bonus-button-styles'
import { Device } from '@baazi-games/rn-utils-device'
import { getImage } from '@assets'

interface TableFTDBonusButtonProps {
  table: PokerTableView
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

  if (!Device.isFull || !ftdBonusAmount || !isAllowedGameType || table.isTableClosed || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableBonusButton} onPress={handlePress}>
        <CustomImage source={getImage('released_bonus')} style={styles.BonusIcon} />
      </CustomTouchableOpacity>
    )
  }

})

import React, { useCallback } from 'react'
import { TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './table-hand-history-button.styles'
import { colors, Icon } from '@theme'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

interface TableTopUpProps {
  sharedComponents : SharedComponentsRef
  gameState: any
}

export const TableHandHistoryButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {

  const { sharedComponents, gameState } = props

  const handleHandHistory = useCallback(() => {
    sharedComponents.handHistory.current && sharedComponents.handHistory.current.show(gameState)
  }, [])

  return (
    <TouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
      <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
    </TouchableOpacity>
  )

})

import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'
import { AppHaptics } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './rule-info-button-ofc.styles'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'

interface OFCRulesInfoButtonProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableViewOFC
}

export const RulesInfoButtonOFC: React.FunctionComponent<OFCRulesInfoButtonProps> = observer((props) => {
  const { sharedComponents, table } = props

  const store = useStores()

  const handleOpenOfcRules = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    sharedComponents?.ofcRules?.current?.show()
  }).current

  if (table?.isFantasyHand) return null

  return (
    <CustomTouchableOpacity testID="game-table-info-button" style={styles.InfoIcon} onPress={handleOpenOfcRules}>
      <Icon name={'info-icon-big'} size={22} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )
})

import React, { useRef } from 'react'
import { CustomTouchableOpacity, Icon } from '@components'
import { SharedComponentsRef } from 'app/screens/poker-tables/poker-table-main/import/use-game-shared-components'
import { styles } from './hand-history-button-ofc.styles'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'
import { colors } from '@theme'
import { AppHaptics } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { FestivalIcon } from '../../../poker-table-view/components/festival-icon'

interface HandHistoryButtonOFCProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableViewOFC
}

export const HandHistoryButtonOFC: React.FC<HandHistoryButtonOFCProps> = observer((props) => {
  const store = useStores()
  const { sharedComponents, table } = props

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId)

  const handleHandHistoryOpen = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    sharedComponents?.ofcHandHistory?.current?.show()
  }).current

  if (table?.isFantasyHand) return null

  return (
    <CustomTouchableOpacity testID='game-table-ofc-hand-history-button' style={styles.ButtonHand} onPress={handleHandHistoryOpen}>
      {displayFestivities && <FestivalIcon />}
      <Icon name="table-hands" size={26} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )
})

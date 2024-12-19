import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'
import { AppHaptics } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './chat-button-ofc.styles'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'
import { FestivalIcon } from '../../../poker-table-view/components/festival-icon'

interface ChatButtonOFCProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableViewOFC
}

export const ChatButtonOFC: React.FunctionComponent<ChatButtonOFCProps> = observer((props) => {
  const store = useStores()
  const { sharedComponents, table } = props

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId)

  const handleChatSidebar = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    sharedComponents?.chat?.current?.show()
  }).current

  if (table?.isFantasyHand) return null

  return (
    <CustomTouchableOpacity testID="game-table-chat-button" style={styles.ButtonChat} onPress={handleChatSidebar}>
      {displayFestivities && <FestivalIcon />}
      <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
    </CustomTouchableOpacity>
  )
})

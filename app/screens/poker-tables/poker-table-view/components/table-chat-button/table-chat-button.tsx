import React, { useRef } from 'react'
import { TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-chat-button.styles'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef,
  gameState: any
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = (props) => {

  const { sharedComponents, gameState } = props

  const handleChatSidebar = useRef(() => {
    sharedComponents?.chat.current && sharedComponents?.chat.current.show(gameState)
  }).current

  return (
    <TouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
      <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
    </TouchableOpacity>
  )

}

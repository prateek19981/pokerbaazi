import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-logs-button-styles'
import { SharedComponentsRef } from 'app/screens/poker-tables/poker-table-main/import/use-game-shared-components'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'

interface TableLogsButtonProps {
  table: PokerTableView
  modals: any
}

export const TableLogsButton = observer((props: TableLogsButtonProps) => {
  const { modals } = props
  const handlePress = useCallback(() => {
    modals.activeTableLogs?.current?.show()
  }, [])

  if (Device.isRelease) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.TableLogsButton} onPress={handlePress}>
      <CustomImage source={images['image_mode_test']} style={styles.LogsButton} />
    </CustomTouchableOpacity>
  )
})

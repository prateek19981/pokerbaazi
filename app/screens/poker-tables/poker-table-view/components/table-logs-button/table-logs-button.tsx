import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-logs-button-styles'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { useStores } from '@models'

interface TableLogsButtonProps {
  table: PokerTableView
  modals: any
}

export const TableLogsButton = observer((props: TableLogsButtonProps) => {
  const { modals } = props
  const store = useStores()
  const handlePress = useCallback(() => {
    modals.activeTableLogs?.current?.show()
  }, [])

  if (Device.isRelease || !store.AppStaticConfigStore.tableLogsEnabled) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.TableLogsButton} onPress={handlePress}>
      <CustomImage source={images['image_mode_test']} style={styles.LogsButton} />
    </CustomTouchableOpacity>
  )
})

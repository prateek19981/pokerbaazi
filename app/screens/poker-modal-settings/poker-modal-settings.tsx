import React, { memo, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalSettingsComponent } from './poker-modal-settings-component'

const PokerModalSettingsInternal: React.FunctionComponent = observer(() => {
  const store = useStores()
  const isVisible = store.PokerTables.showTableSettings.isVisible
  const tableSettings = store.PokerTables.pokerTableSettings.currentSettings
  const settingsModalRef = useRef(null)

  useEffect(() => {
    if (settingsModalRef.current) isVisible ? settingsModalRef.current.show() : settingsModalRef.current.hide()
  }, [isVisible])

  return (
    <PokerModalSettingsComponent
      ref={settingsModalRef}
      tableSettings={tableSettings}
    />
  )
})
export const PokerModalSettings = memo(PokerModalSettingsInternal)

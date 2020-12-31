import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerModalThemeComponent } from './poker-modal-theme-component'

export const PokerModalTheme: Component = observer(() => {
  const store = useStores()

  const themeModalRef = useRef(null)
  const isVisible = store.PokerTables.showThemeSettings.isVisible

  useEffect(() => {
    if (themeModalRef.current) {
      isVisible ? themeModalRef.current.show() : themeModalRef.current.hide()
    }
  }, [isVisible])

  return (
    <PokerModalThemeComponent
      ref={themeModalRef}
    />
  )
})

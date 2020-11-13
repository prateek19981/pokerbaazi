import React, { FunctionComponent as Component, memo, useEffect, useRef } from 'react'
import { ModalCommonProps } from './poker-modal-common.props'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalCommonComponent } from './poker-modal-common-component'

const PokerModal: Component<ModalCommonProps> = observer(props => {
  const { showCommonPopup, onCloseModal, table } = props
  const store = useStores()
  const tableId = table && table.tableId
  const isVisible = tableId
    ? store.PokerTables.showCommonModal.isVisible(tableId)
    : store.HomeTourneysDetails.isVisible

  const commonModalRef = useRef(null)

  useEffect(() => {
    if (commonModalRef.current) {
      isVisible ? commonModalRef.current.show() : commonModalRef.current.hide()
    }
  }, [isVisible])

  return (
    <PokerModalCommonComponent
      ref={commonModalRef}
      showCommonPopup={showCommonPopup}
      onCloseModal={onCloseModal}
    />
  )
})

export const PokerModalCommon = memo(PokerModal)

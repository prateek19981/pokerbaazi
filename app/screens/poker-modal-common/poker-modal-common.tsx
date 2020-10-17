import React, { FunctionComponent as Component, memo, useEffect, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { ModalCommonProps } from './poker-modal-common.props'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalCommonComponent } from './poker-modal-common-component'

export const PokerModal: Component<ModalCommonProps> = observer(props => {
  const { showCommonPopup, onCloseModal, tableId } = props
  const store = useStores()
  const isVisible = tableId
    ? store.PokerModals.showCommonModal.isVisible(tableId)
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

import { CustomText } from '@components'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { makeStyles } from './confirm-refund-modal.styles'
import ConfirmRefundBuyIn from '../confirm-refund-buy-in/confirm-refund-buy-in'
import { ConfirmModalButtons } from '../confirm-modal-buttons/confirm-modal-buttons'
import { useStores } from '@models'

interface IConfirmRefundModal {
  showConfirmModal: boolean
  setShowConfirmModal: FunctionType
  refundableAmount: number
  onRefundSuccess: FunctionType
}
const ConfirmRefundModal: React.FunctionComponent<IConfirmRefundModal> = observer((props) => {
  const { showConfirmModal, setShowConfirmModal, refundableAmount, onRefundSuccess } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { AppStaticConfigStore: { ticketRefundConfig } } = store
  return (
    <>
      {showConfirmModal && (
        <ConfirmModalButtons
          screenId="rg-deposit-limits"
          title={ticketRefundConfig.confirmModal.title}
          isVisible={showConfirmModal}
          onModalHide={() => setShowConfirmModal(false)}
          onConfirm={onRefundSuccess}
          RefundInfoComponent={
            <>
              <CustomText style={styles.ConfirmRefundBodyText}>
                {ticketRefundConfig.confirmModal.subtitle}
              </CustomText>
              <ConfirmRefundBuyIn refundableAmount={refundableAmount} />
            </>
          }
        />
      )}
    </>
  )
})

export default ConfirmRefundModal

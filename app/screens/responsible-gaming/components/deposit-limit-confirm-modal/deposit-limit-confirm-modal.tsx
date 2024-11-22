import { formatNumber } from '@baazi-games/js-common-utils'
import { CustomText, OtpDialogRg } from '@components'
import { PLAYER_CATEGORY_MAP } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import LimitChangeCard from '../limit-change-card/limit-change-card'
import { makeStyles } from './deposit-limit-confirm-modal.style'

interface IDepositLimitConfirmModal {
  showConfirmModal: boolean
  setShowConfirmModal: FunctionType
  isLimitAutoApproved?: boolean
}
const DepositLimitConfirmModal: React.FunctionComponent<IDepositLimitConfirmModal> = observer((props) => {
  const { showConfirmModal, setShowConfirmModal, isLimitAutoApproved } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()
  const { isKycDone } = store.UserStore
  const { rgConfig } = store.AppStaticConfigStore
  const { DepositLimitStore } = store.ResponsibleGamingStore
  const { postDepositLimitData, inputAmount, limitPerDay, playerCategory } = DepositLimitStore

  const amountSavedInDb = Number(limitPerDay?.depositLimitAmount)
  const oldLimit = `₹${formatNumber(amountSavedInDb)}`
  const newLimit = `₹${formatNumber(inputAmount)}`
  const isIncreasingMode = amountSavedInDb < inputAmount

  const onSubmitOtp = async (otp: string): Promise<{ errorMessage?: string; error: boolean }> =>
    await postDepositLimitData(otp, isLimitAutoApproved)

  let coolingDays = 0
  if (isKycDone && Object.keys(PLAYER_CATEGORY_MAP).includes(playerCategory)) {
    const userLimitConfig = rgConfig[PLAYER_CATEGORY_MAP[playerCategory]]
    coolingDays = userLimitConfig?.depositCoolingPeriod
  }

  return (
    <>
      {showConfirmModal && (
        <OtpDialogRg
          screenId='rg-deposit-limits'
          title="Confirm Limit Changes"
          isVisible={showConfirmModal}
          activeStep={isLimitAutoApproved ? 0 : 1}
          onFlowEndCallback={() => {
            if (!isLimitAutoApproved) {
              navigation.goBack()
            }
          }}
          onModalHide={() => setShowConfirmModal(false)}
          placeHolders={{
            heading: isLimitAutoApproved
              ? 'Deposit Limit Updated Successfully'
              : 'Request received \nOur team will respond via email in 3 business hours.',
            subHeading: !isLimitAutoApproved ? '(Monday to Sunday 11 AM to 8 PM)' : ''
          }}
          submitOtp={onSubmitOtp}
          limitChangesComponent={
            <>
              <CustomText style={styles.BodyText}>
                {'You have made the following changes in deposit limit, please click on agree button to confirm the same.'}
              </CustomText>
              <LimitChangeCard title={'Daily Deposit Limit'} oldLimit={oldLimit} newLimit={newLimit} />
              {isIncreasingMode && !!coolingDays && (
                <CustomText style={styles.BodyText}>
                  {`A cooldown period of ${coolingDays} days will be enabled once you confirm the changes.`}
                </CustomText>
              )}
            </>
          }
        />
      )}
    </>
  )
})

export default DepositLimitConfirmModal

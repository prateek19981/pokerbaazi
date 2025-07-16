import { CustomText, OtpDialogRg } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { DATE_FORMAT, formatDate } from '@utils'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { makeStyles } from './poker-break-confirm-modal.style.ts'

interface IDepositLimitConfirmModal {
  showConfirmModal: number
  setShowConfirmModal: FunctionType
  isOpenFromRevert?: boolean
  isHomeScreen?: boolean
}
const PokerBreakConfirmModal: React.FunctionComponent<IDepositLimitConfirmModal> = observer((props) => {
  const { showConfirmModal, setShowConfirmModal, isOpenFromRevert, isHomeScreen = false } = props

  const navigation = useNavigation()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { PokerBreakStore } = store.ResponsibleGamingStore
  const { postPokerBreakData, selfExclusionDate, pokerBreakStatus } = PokerBreakStore

  const isPokerBreak = pokerBreakStatus
  const onSubmitOtp = async (otp: string): Promise<{ errorMessage?: string; error: boolean }> =>
    await postPokerBreakData(formatDate(selfExclusionDate, DATE_FORMAT.YYYY_MM_DD), otp, isPokerBreak)

  return (
    <>
      {showConfirmModal != 0 && (
        <OtpDialogRg
          screenId="rg-poker-break"
          activeStep={!isOpenFromRevert ? 0 : 1}
          onFlowEndCallback={() => {
            if (!isHomeScreen) {
              navigation.goBack()
            }
          }}
          title={showConfirmModal === 2 ? 'Want to revert Poker Break?' : 'Want to enable Poker Break?'}
          isVisible={showConfirmModal != 0}
          onModalHide={() => setShowConfirmModal(0)}
          placeHolders={{
            heading: showConfirmModal === 2 ? 'Poker Break Removed Successfully' : 'Your Poker Break has been set successfully!',
            subHeading: ''
          }}
          submitOtp={onSubmitOtp}
          limitChangesComponent={
            <CustomText style={styles.DialogText}>
              {isPokerBreak
                ? 'I hereby agree to play responsibly, use the responsible gaming features and acknowledge the financial risks involved in poker. To proceed confirm via OTP.'
                : 'By enabling Poker Break, you’ll self-exclude yourself from gameplay on all PokerBaazi platforms for your selected duration. To proceed confirm via OTP.'}
            </CustomText>
          }
        />
      )}
    </>
  )
})

export default PokerBreakConfirmModal

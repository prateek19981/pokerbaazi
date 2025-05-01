import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './aic-withdraw-count-modal.styles.ts'
import { getImage } from '@assets'
import { DATE_FORMAT, getFormattedDate } from '@services'
import { getDifferenceInDays } from '@utils'

interface IAICBenefitsInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  aicTotalWithdrawCount: number
  aicAvailableWithdrawCount: number
  standardTotalWithdrawCount: number
  standardAvailableWithdrawCount: number
  expiryDate: string
  monthlyExpiryDate: string
  monthlyRenewDate: string
}

export const AICWithdrawCountModal: React.FunctionComponent<IAICBenefitsInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const {
    isVisible,
    onModalHide,
    aicTotalWithdrawCount,
    aicAvailableWithdrawCount,
    standardTotalWithdrawCount,
    standardAvailableWithdrawCount,
    expiryDate,
    monthlyExpiryDate,
    monthlyRenewDate
  } = props

  const isLastMonth = !monthlyExpiryDate || getDifferenceInDays(expiryDate, monthlyExpiryDate) < 1
  const isAicCountAvailable = aicAvailableWithdrawCount > 0
  const dateToShow = isAicCountAvailable ?  monthlyExpiryDate : monthlyRenewDate

  return (
    <SwipeModal
      tag={'aicwWithdrawCountModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage source={getImage('image_withdraw_icon')} style={styles.HeaderIcon} />
          <CustomText style={styles.InfoTitle}>{'Withdrawals Count'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView>
            <CustomView style={styles.RowCenter}>
              <CustomImage source={getImage('image_aic_logo')} style={styles.LogoIcon} />
              <CustomText style={styles.InfoText}>AIC FREE Standard Withdrawals</CustomText>
            </CustomView>
            <CustomText style={styles.InfoSubText}>
              {isAicCountAvailable
                ? 'Valid untill'
                : isLastMonth
                  ? `You’ve used all ${aicTotalWithdrawCount} AIC FREE standard withdrawals`
                  : 'Renews on'}{' '}
              {(!isLastMonth || isAicCountAvailable) && (
                <CustomText style={styles.BoldText}>
                  {getFormattedDate(dateToShow ? dateToShow : expiryDate, DATE_FORMAT.DD_MM_YYYY)}
                </CustomText>
              )}
            </CustomText>
          </CustomView>
          <CustomView>
            <CustomText
              style={[styles.CountText, !aicAvailableWithdrawCount && styles.RedText]}
            >{`${aicAvailableWithdrawCount}/${aicTotalWithdrawCount} left`}</CustomText>
          </CustomView>
        </CustomView>
        {!!standardTotalWithdrawCount && (
          <CustomView style={styles.InfoDetails}>
            <CustomView>
              <CustomView style={styles.RowCenter}>
                <CustomText style={styles.InfoText}>FREE Standard Withdrawals</CustomText>
              </CustomView>
              <CustomText style={styles.InfoSubText}>
                {standardAvailableWithdrawCount
                  ? 'Valid from 1st till the end of every calendar month'
                  : `You’ve used all ${standardTotalWithdrawCount} FREE standard withdrawals`}
              </CustomText>
            </CustomView>
            <CustomView>
              <CustomText
                style={[styles.CountText, styles.GreyText, !standardAvailableWithdrawCount && styles.RedText]}
              >{`${standardAvailableWithdrawCount}/${standardTotalWithdrawCount} left`}</CustomText>
            </CustomView>
          </CustomView>
        )}
        <CustomButton title={'Close'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
      <CustomImage source={getImage('image_aic_benefits_modal_bg')} style={styles.HeaderBg} resizeMode={'contain'} />
    </SwipeModal>
  )
}

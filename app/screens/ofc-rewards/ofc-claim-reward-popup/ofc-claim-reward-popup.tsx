import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { makeStyles } from './ofc-claim-reward-popup.styles'

interface OfcClaimRewardPopupProps {
  amount: string
  continueAction: FunctionType
}
export const OfcClaimRewardPopup: React.FunctionComponent<OfcClaimRewardPopupProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { amount, continueAction } = props

  return (
    <CustomView style={styles.MainContainer}>
      <CustomView style={styles.HeaderTextContainer}>
        <CustomText style={styles.HeadingText}>Congratulations!</CustomText>
        <CustomText style={styles.SubHeadingText}>Successfully accomplish the task</CustomText>
      </CustomView>
      <CustomView style={styles.row}>
        <CustomView style={styles.CreditedContainer}>
          <CustomImage source={getImage('image_cash_money_rupee')} style={styles.Icon} />

          <CustomView style={styles.CreditedTextContainer}>
            <CustomText style={styles.CreditedText}>Credited</CustomText>
            <CustomText style={styles.CreditedValueText}>{'+' + amount + ' Cashback'}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>

      <CustomView style={styles.ButtonWrapper}>
        <CustomButton title={'CONTINUE'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={continueAction} />
      </CustomView>
    </CustomView>
  )
})

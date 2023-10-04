import * as React from 'react'
import { CustomText, CustomView } from '@components'

import { makeStyles } from './gst-free-popup.styles'
import { useTheme } from '@theme'

import GstFreeIcon from './assets/gst-free-icon.svg'

interface GstFreePopupProps {
    isAllGstRefunded: boolean
    refundRate: string
    toBeRefundedAmountInKLC: string | number
    totalRequestedAmountInKLC: string | number
    rate: number | string
}

export const GstFreePopup = (props: GstFreePopupProps) => {
  const { isDark } = useTheme()
  const styles = makeStyles(isDark)
  const { isAllGstRefunded, refundRate, toBeRefundedAmountInKLC, totalRequestedAmountInKLC, rate } = props
  return (
    <CustomView style={styles.GstFreeContainer}>
        <CustomView style={styles.PositionCenter}>
          <CustomText style={styles.GstFreeSubText}>{'You get' }</CustomText>
          <CustomView style={styles.RowCenter}>
            <GstFreeIcon />
            <CustomText style={styles.GstFreeText}>{isAllGstRefunded ? 'GST Free Deposits' : `${refundRate}% Off on GST`}</CustomText>
            <GstFreeIcon />
          </CustomView>
        </CustomView>
        <CustomView style={styles.GstAmountContainer}>
          <CustomText style={styles.GstAmountText}>{`You will save ₹${toBeRefundedAmountInKLC}`}</CustomText>
          <CustomText style={styles.GstAmountSubText}>{`on your deposit request of ₹${totalRequestedAmountInKLC}`}</CustomText>
        </CustomView>
        <CustomView style={styles.GstNoteContainer}>
          <CustomText style={styles.GstNoteText}>
            {`${rate}% GST will be `}
            <CustomText style={styles.GstNoteSubText}>{'paid by PokerBaazi on your behalf'}</CustomText>
          </CustomText>
        </CustomView>
        {/* <CustomTouchableOpacity key={'Continue To Deposit'} onPress={ () => store.ToasterStore.removeDialogWithView(ScreenId)} style={styles.GstPopupButtonContainer}>
          <CustomText style={styles.GstPopupButtonText}>{'Continue To Deposit'}</CustomText>
          <Icon name={'table-arrow-down'} />
        </CustomTouchableOpacity> */}
      </CustomView>
  )
}

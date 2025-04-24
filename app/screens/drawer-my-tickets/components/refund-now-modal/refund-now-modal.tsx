import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './refund-now-modal.styles.tsx'
import { getImage } from '@assets'
import { useStores } from '@models'

interface RefundNowModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage?: CustomImageSource
  title?: string
  subTitle?: string
}

const RefundNowModal: React.FunctionComponent<RefundNowModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide } = props
  const store = useStores()
  const { AppStaticConfigStore: { ticketRefundConfig } } = store

  return (
    <SwipeModal
      tag={'RgInfoModal'}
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
          <CustomImage style={styles.InfoIcon} source={getImage('image_refund_ticket')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{ticketRefundConfig.refundModal.title}</CustomText>
        </CustomView>
        <CustomText style={styles.InfoSubTitle}>{ticketRefundConfig.refundModal.subtitle}</CustomText>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default RefundNowModal

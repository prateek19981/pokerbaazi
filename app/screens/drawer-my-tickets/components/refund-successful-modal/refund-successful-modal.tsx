import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './refund-successful-modal.styles.tsx'
import { getImage } from '@assets'
import { useStores } from '@models'

interface RefundSuccessfulModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage?: CustomImageSource
  title?: string
  subTitle?: string
}

const RefundSuccessfulModal: React.FunctionComponent<RefundSuccessfulModal> = (props) => {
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
      <CustomView style={styles.RefundSuccessMainContainer}>
        <CustomView style={styles.RefundSuccessTopContainer}>
          <CustomImage style={styles.SuccessTickIcon} source={getImage('image_success_tick')} resizeMode={'contain'} />
          <CustomText style={styles.RefundSuccessText}>{ticketRefundConfig.refundSuccess}</CustomText>
        </CustomView>

        <CustomView style={styles.RefundSuccessBottomContainer}>
          <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}

export default RefundSuccessfulModal

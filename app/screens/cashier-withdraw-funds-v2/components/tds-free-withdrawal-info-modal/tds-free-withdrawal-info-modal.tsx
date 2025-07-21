import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './tds-free-withdrawal-info-modal.style'

interface TdsFreeWithdrawalInfoModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage: CustomImageSource
  title: string
  subTitle: string
}

const TdsFreeWithdrawalInfoModal: React.FunctionComponent<TdsFreeWithdrawalInfoModalProps> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, headerImage, title, subTitle } = props

  return (
    <SwipeModal
      tag={'TdsFreeWithdrawalInfoModal'}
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
          <CustomImage style={styles.InfoIcon} source={headerImage} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{title}</CustomText>
        </CustomView>
        <CustomText style={styles.InfoSubTitle}>{subTitle}</CustomText>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default TdsFreeWithdrawalInfoModal

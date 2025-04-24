import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './ticket-info-modal.styles.ts'

interface ITicketInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage: CustomImageSource
  title: string
  subTitle: string
}

const TicketInfoModal: React.FunctionComponent<ITicketInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, headerImage, title, subTitle } = props

  return (
    <SwipeModal
      tag={'TicketInfoModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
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

export default TicketInfoModal

import { CustomButton, CustomImage, CustomImageSource, CustomLinearGradient, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './tds-promotion-modal.styles.tsx'
import { getImage } from '@assets'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface TDSPromotionModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  maxWithdrawAmount: number
  withdrawCount: number
  validUntilDate: string
}
interface TDSPromotionItemProps {
  image: CustomImageSource
  text: string
  subContainerStyle?: object
  subContainerIconStyle?: object
  subContainerTextStyle?: object
}
const TDSPromotionItem: React.FC<TDSPromotionItemProps> = (props: TDSPromotionItemProps) => {
  const { image, text, subContainerStyle = {}, subContainerIconStyle = {}, subContainerTextStyle = {} } = props

  return (
    <CustomView style={subContainerStyle}>
      <CustomImage style={subContainerIconStyle} source={getImage(image)} resizeMode="contain" />
      <CustomText style={subContainerTextStyle}>{text}</CustomText>
    </CustomView>
  )
}

const TDSPromotionModal: React.FC<TDSPromotionModalProps> = observer((props: TDSPromotionModalProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { isVisible, onModalHide, maxWithdrawAmount, withdrawCount, validUntilDate } = props

  const { tdsPromoPopupContent } = store.AppStaticConfigStore.cashierConfig
  const { info1, info2, info3, infoModalHeader } = tdsPromoPopupContent

  return (
    <SwipeModal
      tag={'TDSModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.TDSPromotionContainer}>
        <CustomView style={styles.TDSPromotionTopContainer}>
          <TDSPromotionItem
            image="tds_promotion_icon"
            text={infoModalHeader?.replace('__MAX_WINNING__', convertNumberToCommasKLC(maxWithdrawAmount)?.toString())}
            subContainerStyle={styles.TDSPromotionHeadingContainer}
            subContainerIconStyle={styles.TDSIcon}
            subContainerTextStyle={styles.TDSHeadingText}
          />

          <CustomView style={styles.TDSPromotionMiddleContainer}>
            <TDSPromotionItem
              image="tds_promotion_withdraw"
              text={info1
                ?.replace('__MAX_WINNING__', convertNumberToCommasKLC(maxWithdrawAmount)?.toString())
                ?.replace('__WITHDRAW_COUNT__', withdrawCount?.toString())}
              subContainerStyle={styles.TDSAmount}
              subContainerIconStyle={styles.TDSSubIcon}
              subContainerTextStyle={styles.TDSSubText}
            />

            <CustomLinearGradient
              colors={[colors.palette.white, colors.palette.blueC8, colors.palette.white]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.Separator2}
            />

            <TDSPromotionItem
              image="tds_promotion_wallet"
              text={info2}
              subContainerStyle={styles.TDSAmount}
              subContainerIconStyle={styles.TDSSubIcon}
              subContainerTextStyle={styles.TDSSubText}
            />

            <CustomLinearGradient
              colors={[colors.palette.white, colors.palette.blueC8, colors.palette.white]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.Separator2}
            />

            <TDSPromotionItem
              image="tds_promotion_timer"
              text={info3?.replace('__TILL_DATE__', getFormattedDate(validUntilDate, DATE_FORMAT.Do_MMMM))}
              subContainerStyle={styles.TDSAmount}
              subContainerIconStyle={styles.TDSSubIcon}
              subContainerTextStyle={styles.TDSSubText}
            />
          </CustomView>
        </CustomView>

        <CustomView style={styles.TDSPromotionBottomContainer}>
          <CustomButton
            title={'Understood'}
            type="solid"
            style={styles.TDSUnderstoodButton}
            titleStyle={styles.ButtonTextStyle}
            onPress={onModalHide}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})

export default TDSPromotionModal

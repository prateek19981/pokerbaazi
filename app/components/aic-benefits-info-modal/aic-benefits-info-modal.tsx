import { getImage } from '@assets'
import { ModalType } from '@baazi-games/rn-components-swipe-modal'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { AicBenefitsModalType } from '@constants'
import { useTheme } from '@theme'
import React, { FC, useCallback, useState } from 'react'
import { StyleProp, TextStyle } from 'react-native'
import { makeStyles } from './aic-benefits-info-modal.styles'

type TAicBenefitsConfig = {
  title: string
  info: string
  image: string
  shouldBeBold?: string
  actionCta?: boolean
  question?: string
}

type TAicBenefitsModalConfig = {
  [key in AicBenefitsModalType]: TAicBenefitsConfig
}

const aicBenefitsModalConfig: TAicBenefitsModalConfig = {
  [AicBenefitsModalType.POWER_UP]: {
    title: 'Power-Ups',
    info: 'Get __POWER_UP_COUNT__ Power-Ups every month to enjoy boosted Cashback for __POWER_UP_DURATION__ hours. Activate anytime and maximize your rewards.\n\nCashback accrued will be credited every Monday at 12 AM.',
    image: 'image_aic_power_up_icon',
    shouldBeBold: 'boosted Cashback'
  },
  [AicBenefitsModalType.POWER_UP_MEMBER]: {
    title: 'Power-Ups',
    question: 'What is a Power-Up?',
    info: 'A Power-Up is an exclusive feature that boosts your Cashback for __POWER_UP_DURATION__ hours upto __POWER_UP_COUNT__ times in a month. Accrued Cashback will be credited every Monday at 12 AM.',
    image: 'image_aic_power_up_icon',
    shouldBeBold: 'What is a Power-Up?'
  },
  [AicBenefitsModalType.DISCOUNTED_TICKETS]: {
    title: 'Discounted Tournaments',
    info: 'Avail exclusive discounts and join select tournaments at discounted prices. Discounts are pre-set at the time of tournament creation.',
    image: 'images_tickets_icon',
    shouldBeBold: 'discounted prices'
  },
  [AicBenefitsModalType.WITHDRAWALS]: {
    title: 'FREE Withdrawals',
    info: 'Enjoy __WITHDRAWALS__ free additional standard withdrawals every membership month and withdraw your winnings without processing fees.\n\nSave more while you play more!',
    image: 'image_withdraw_icon',
    shouldBeBold: '__WITHDRAWALS__ free additional standard withdrawals'
  },
  [AicBenefitsModalType.RAKEBACK]: {
    title: '__RAKEBACK__% Cashback',
    info: 'Earn up to __RAKEBACK__% Cashback across all cash games.\n\nCashback accrued will be credited every Monday at 12 AM.',
    image: 'image_rakeback_icon',
    shouldBeBold: '__RAKEBACK__% Cashback'
  },
  [AicBenefitsModalType.SUPPORT]: {
    title: 'Premium Support',
    info: 'Experience priority support with quick, hassle-free solutions to any issue. Our dedicated support team has got you covered.',
    image: 'images_support_icon',
    shouldBeBold: 'priority support'
  },
  [AicBenefitsModalType.ACTIVATE_POWER_UP]: {
    title: 'Activate Power-Up',
    question: 'Are you ready to Power-Up?',
    info: 'Confirm to activate Power-Up and enjoy Boosted Cashback for the next __POWER_UP_DURATION__ hours.',
    image: 'image_aic_power_up_icon',
    actionCta: true,
    shouldBeBold: 'Are You Ready to Power-Up?'
  }
}

interface IBoldedText {
  text: string
  shouldBeBold: string
  boldStyle: StyleProp<TextStyle>
  style: StyleProp<TextStyle>
}

const BoldedText: FC<IBoldedText> = ({ text, shouldBeBold, boldStyle, style }) => {
  const textArray: string[] = text.split(shouldBeBold)
  return (
    <CustomText style={style}>
      {textArray.map((item, index) => (
        <CustomText style={style} key={`${index}`}>
          {item}
          {index !== textArray.length - 1 && <CustomText style={[style, boldStyle]}>{shouldBeBold}</CustomText>}
        </CustomText>
      ))}
    </CustomText>
  )
}

interface IAICBenefitsInfoModal {
  aicBenefitsModalType: AicBenefitsModalType | ''
  onModalHide: FunctionType
  benefitsData?: {
    powerUpCount?: number
    exclusiveEmojis?: boolean
    rakebackPercentage?: number
    discountedTicketActive?: boolean
    freeStdWithdrawalCount?: number
    rakebackRatioOnPowerUp?: number
    powerUpDurationInHours?: number
  }
  ctaCallback?: FunctionType
  onCancel?: FunctionType
}

export const AICBenefitsInfoModal: React.FunctionComponent<IAICBenefitsInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { aicBenefitsModalType, onModalHide, benefitsData, ctaCallback, onCancel } = props

  const [isButtonLoading, setIsButtonLoading] = useState(false)

  const modalData: TAicBenefitsConfig = aicBenefitsModalConfig[aicBenefitsModalType] || {}

  const title: string = modalData.title
    ?.replace('__WITHDRAWALS__', String(benefitsData?.freeStdWithdrawalCount || 3))
    .replace('__RAKEBACK__', String(benefitsData?.rakebackPercentage || ''))
  const info: string = modalData.info
    ?.replace('__WITHDRAWALS__', String(benefitsData?.freeStdWithdrawalCount || 3))
    .replace('__RAKEBACK__', String(benefitsData?.rakebackPercentage || ''))
    .replace('__POWER_UP_DURATION__', String(benefitsData?.powerUpDurationInHours || ''))
    .replace('__POWER_UP_COUNT__', String(benefitsData?.powerUpCount || ''))
  const shouldBeBold: string | undefined = modalData.shouldBeBold
    ?.replace('__WITHDRAWALS__', String(benefitsData?.freeStdWithdrawalCount || 3))
    .replace('__RAKEBACK__', String(benefitsData?.rakebackPercentage || ''))

  const question: string = modalData.question || ''

  const onProceed = useCallback(async () => {
    setIsButtonLoading(true)
    await ctaCallback?.()
    setIsButtonLoading(false)
  }, [ctaCallback])

  return (
    <SwipeModal
      tag={'aicBenefitsModal'}
      isVisible={aicBenefitsModalType !== ''}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-100}
      showHeader={false}
      modalType={ModalType.REANIMATED}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage source={getImage(modalData.image)} style={styles.HeaderIcon} />
          <CustomText style={styles.InfoTitle}>{title}</CustomText>
        </CustomView>
        <CustomView style={styles.PaddingHorizontal}>
          <CustomView style={styles.InfoDetails}>
            {question ? <CustomText style={styles.InfoQuestionTitle}>{question}</CustomText> : ''}
            <CustomText style={styles.InfoSubTitle}>
              {shouldBeBold ? <BoldedText text={info} shouldBeBold={shouldBeBold} boldStyle={styles.BoldStyle} style={styles.InfoSubTitle} /> : info}
            </CustomText>
          </CustomView>
          {modalData.actionCta
            ? (
              <CustomView style={styles.RowCenter}>
                <CustomButton
                  title={'Cancel'}
                  type="solid"
                  style={styles.CancelButtonStyle}
                  titleStyle={styles.CancelButtonTextStyle}
                  onPress={onCancel ? onCancel : onModalHide}
                />
                <CustomButton
                  title={'Activate'}
                  type="solid"
                  style={styles.ProceedButtonStyle}
                  titleStyle={styles.ButtonTextStyle}
                  onPress={onProceed}
                  isLoading={isButtonLoading}
                  disabled={isButtonLoading}
                />
              </CustomView>
            )
            : (
              <CustomButton title={'Close'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
            )}
        </CustomView>
      </CustomView>
      <CustomImage source={getImage('image_aic_benefits_modal_bg')} style={styles.HeaderBg} resizeMode={'contain'} />
    </SwipeModal>
  )
}

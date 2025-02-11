import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyle } from './aic-icon-change-success-modal.styles'

interface AicIconChangeSuccessModalProps {
  isVisible: boolean
  onModalHide: () => void
}

export const AicIconChangeSuccessModal: React.FC<AicIconChangeSuccessModalProps> = (props: AicIconChangeSuccessModalProps) => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const { isVisible, onModalHide } = props

  return (
    <SwipeModal
      tag={'aic_icon_change_modal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.SuccessView}>
        <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.CircleTickIcon} />

        <CustomText style={styles.Heading}>{'App Icon Changed Successfully'}</CustomText>
        <CustomButton
          onPress={() => {
            onModalHide()
          }}
          title={'Okay'}
          type="solid"
          style={styles.OkayButton}
          titleStyle={styles.OkayButtonText}
        />
      </CustomView>
    </SwipeModal>
  )
}

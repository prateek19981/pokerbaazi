import React, { useState } from 'react'
import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { getImage } from '@assets'
import { useTheme } from '@theme'
import { makeStyle } from './aic-icon-change-modal.styles'
import { APP_ICONS } from '@constants'
import { StoreRef } from '@models'

interface AicIconChangeModalProps {
  isVisible: boolean
  onModalHide: () => void
  successCallback?: FunctionType
  defaultIconImage: string
  aicIconImage: string
  isDynamicIconEnabled: boolean
  defaultIconName: string
}

const AicIconChangeModal: React.FC<AicIconChangeModalProps> = ({
  isVisible,
  onModalHide,
  successCallback,
  defaultIconImage,
  aicIconImage,
  isDynamicIconEnabled,
  defaultIconName
}) => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const [isChangingIcon, setIsChangingIcon] = useState(false)

  const onChangeIcon = async (): Promise<void> => {
    setIsChangingIcon(true)
    try {
      const aicIconKey = isDynamicIconEnabled ? `${defaultIconName}AIC` : 'AIC'
      const aicIcon = (aicIconKey in APP_ICONS) ? APP_ICONS[aicIconKey] : APP_ICONS.AIC
      await StoreRef.store?.AICStore.changeAppIcon(aicIcon)
      successCallback?.()
    } catch (error) {
      console.log(error)
    }
    setIsChangingIcon(false)
    onModalHide()
  }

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
      <CustomView style={styles.ImageBackgroundImage}>
        <CustomView style={styles.InnerContainer1}>
          <CustomView style={styles.AicIconContainer}>
            <CustomImage source={getImage('image_aic_logo')} style={styles.ImageAicIcons} />
          </CustomView>
          <CustomText style={styles.TextStyle}>ALL-IN CLUB Privilege</CustomText>
        </CustomView>
        <CustomView style={styles.InnerContainer2}>
          <CustomView style={styles.TransitionContainer}>
            <CustomText style={styles.BodyTextStyle}>{'Upgrade to the exclusive ALL-IN CLUB icon'}</CustomText>
            <CustomView style={styles.PokerBaaziLogo}>
              <CustomImage
                source={isDynamicIconEnabled && !!defaultIconImage ? { uri: defaultIconImage } : getImage('image_aic_pb_blue_logo')}
                style={styles.PokerBaaziLogoBlue}
              />
              <CustomImage source={getImage('image_aic_arrow')} style={styles.PokerBaaziLimitChangeArrow} resizeMode={'contain'} />
              <CustomImage
                source={isDynamicIconEnabled && !!aicIconImage ? { uri: aicIconImage } : getImage('image_aic_pb_golden_logo')}
                style={styles.PokerBaaziLogoGolden}
              />
            </CustomView>
          </CustomView>

          <CustomView style={styles.BtnWrapper}>
            <CustomTouchableOpacity style={styles.CancelBtn} onPress={onModalHide}>
              <CustomText style={styles.CancelText}>Cancel</CustomText>
            </CustomTouchableOpacity>

            <CustomButton
              title={'Change Now'}
              containerStyle={styles.ChangeNowBtn}
              titleStyle={styles.ChangeNowBtnText}
              isLoading={isChangingIcon}
              onPress={onChangeIcon}
            />
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomImage source={getImage('image_aic_benefits_modal_bg')} style={styles.HeaderBg} resizeMode={'contain'} />
    </SwipeModal>
  )
}

export default AicIconChangeModal

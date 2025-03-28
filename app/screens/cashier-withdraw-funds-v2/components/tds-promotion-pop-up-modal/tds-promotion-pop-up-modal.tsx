import { getImage } from '@assets'
import {
  CustomButton,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomScrollView,
  CustomText,
  CustomView,
  SwipeModal
} from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { makeStyles } from './tds-promotion-pop-up-modal.style'

interface TdsPromotionPopUpModalProps {
  isVisible: boolean
  onModalHide: FunctionType
  maxWinning: number
  validTill: string
  maxWithdrawal: number
}

export const TdsPromotionPopUpModal: React.FC<TdsPromotionPopUpModalProps> = observer((props: TdsPromotionPopUpModalProps) => {
  const styles = makeStyles(colors)
  const store = useStores()
  const { tdsPromoPopupContent } = store.AppStaticConfigStore.cashierConfig
  const { subHeader, info1, info2, info3, bannerLink } = tdsPromoPopupContent
  const { isVisible, onModalHide, maxWinning, validTill, maxWithdrawal } = props
  const Seperator: React.FC = () => (
    <CustomLinearGradient
      colors={[colors.palette.white, colors.palette.blueC8, colors.palette.white]}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={styles.Seperator}
    />
  )
  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={() => null}
      showHeader={false}
      animationOffset={-500}
      enableSwipe={false}
      containerStyle={styles.SwipeModalStyle}
    >
      <CustomImageBackground source={getImage('tds_promotion_pop_up_bg')} style={styles.MainContainer} resizeMode="stretch">
        <CustomScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.ScrollView} bounces={false} overScrollMode="never">
          <CustomView style={styles.TopContainer}>
            <CustomView style={styles.HeaderContainer}>
              <CustomImage source={{ uri: bannerLink }} style={styles.TdsLogo} resizeMode='stretch'/>
            </CustomView>
            <CustomView style={styles.CenterContainer}>
              <CustomText style={styles.CenterTextPrimary}>{subHeader}</CustomText>
              <CustomView style={styles.InfoContainer}>
                <CustomView style={styles.InfoItemContainer}>
                  <CustomImage source={getImage('tds_promotion_withdraw')} style={styles.InfoIcon} />
                  <CustomText style={styles.InfoText}>
                    {info1
                      ?.replace('__MAX_WINNING__', convertNumberToCommasKLC(maxWinning)?.toString())
                      ?.replace('__WITHDRAW_COUNT__', maxWithdrawal?.toString())}
                  </CustomText>
                </CustomView>
                <Seperator />
                <CustomView style={styles.InfoItemContainer}>
                  <CustomImage source={getImage('tds_promotion_wallet')} style={styles.InfoIcon} />
                  <CustomText style={styles.InfoText}>{info2}</CustomText>
                </CustomView>
                <Seperator />
                <CustomView style={styles.InfoItemContainer}>
                  <CustomImage source={getImage('tds_promotion_timer')} style={styles.InfoIcon} />
                  <CustomText
                    style={styles.InfoText}
                  >{`${info3?.replace('__TILL_DATE__', getFormattedDate(validTill, DATE_FORMAT.Do_MMMM))}`}</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomScrollView>
        <CustomView style={styles.BottomContainer}>
          <CustomButton
            title={'Understood'}
            titleStyle={styles.ButtonText}
            containerStyle={styles.ButtonContainerStyle}
            onPress={onModalHide}
          />
          <CustomText style={styles.TncText}>Offer valid as per T&Cs</CustomText>
        </CustomView>
      </CustomImageBackground>
    </SwipeModal>
  )
})

import { CustomImage, CustomPressable, CustomText, CustomView } from '@components'
import React from 'react'
import { styles } from './aic-buyin-modal.styles'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@services'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { aicConfig } from '../../models/app-static-config/aic-config'

interface IAicBuyinModalProps {
  originalPrice: number
  discountedPrice: number
}

export const AICBuyinModal = (props: IAicBuyinModalProps): React.JSX.Element => {
  const store = useStores()
  const { discountedPrice, originalPrice } = props
  const { aicBuyinBenefits, aicJoinButtonText, aicBuyinModalHeading, aicJoinViewMoreText, aicBuyinModalSubHeading1, aicBuyinModalSubHeading2, aicBuyinModalFooterText  } = store.AppStaticConfigStore.aicConfig || aicConfig

  const onPress = (): void => {
    store.ToasterStore.removeBottomSheetDialog('AicBuyinModal')
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_MODAL_JOIN_CLICKED, store.AuthStore)
    RootNavigation.navigate('AICScreen')
  }
  return (
    <>
      <CustomView style={styles.Header}>
        <CustomImage source={getImage('aic_join_now_pattern')} style={styles.Pattern} resizeMode={'contain'} />
        <CustomImage source={getImage('aic_join_now_logo')} style={styles.Logo} resizeMode={'cover'} />
        <CustomText style={styles.HeaderText}>{aicBuyinModalHeading}</CustomText>
      </CustomView>
      <CustomView style={styles.SeparatorView}/>
      <CustomView style={styles.ContentContainer}>
        <CustomView style={styles.ContentView}>
          <CustomText style={styles.SubHeading}>{aicBuyinModalSubHeading1}</CustomText>
          <CustomView style={styles.PriceView}>
            <CustomText style={styles.PriceText}>Original Price</CustomText>
            <CustomView style={styles.DiscountPriceView}>
              <CustomImage source={getImage('aic_join_now_logo')} style={styles.MemberIcon} resizeMode={'contain'} />
              <CustomText style={styles.PriceText}>Member Price</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.AmountContainer}>
            <CustomView style={styles.AmountIconContainer}>
              <CustomImage source={getImage('image_games_tournament_entry')} style={styles.CashIcon} />
              <CustomText style={styles.OriginalPrice}>
                {`₹${convertNumberToCommasKLC(Number(originalPrice), true, false, true)}`}
              </CustomText>
            </CustomView>
            <CustomImage source={getImage('aic_arrow')} style={styles.ArrowIcon} />
            <CustomView style={styles.AmountIconContainer}>
              <CustomImage source={getImage('image_games_tournament_entry')} style={styles.CashIcon} />
              <CustomText style={styles.DiscountPrice}>
                {`₹${convertNumberToCommasKLC(Number(discountedPrice), true, false, true)}`}
              </CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ContentView}>
          <CustomText style={styles.SubHeading}>{aicBuyinModalSubHeading2}</CustomText>
          <CustomView style={styles.BenefitsList}>
            {aicBuyinBenefits.map((item) => <CustomView key={item.icon} style={styles.BenefitsView}>
              <CustomImage source={getImage(item.icon)} style={styles.MemberIcon} />
              <CustomText style={styles.BenefitsText}>{item.text}</CustomText>
            </CustomView>)}
          </CustomView>
          <CustomPressable style={styles.TextButton} onPress={onPress}>
            <CustomText style={styles.TextBtnText}>{aicJoinViewMoreText}</CustomText>
          </CustomPressable>
        </CustomView>
        <CustomView style={styles.Tandc}>
          <CustomImage source={getImage('lock_icon')} style={styles.LockIcon} />
          <CustomText style={styles.PriceText}>{aicBuyinModalFooterText}</CustomText>
        </CustomView>
        <CustomPressable style={styles.JoinButton} onPress={onPress}>
          <CustomText style={styles.JoinText}>{aicJoinButtonText}</CustomText>
        </CustomPressable>
      </CustomView>
    </>
  )
}
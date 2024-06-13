import React, { useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomImage, CustomSafeAreaView, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { BonusType } from '@constants'

import { makeStyles } from './cashier-gift-card.styles'
import { getImage } from '@assets'

const screenId = 'CashierGiftCard'

interface CashierGiftCardInterface {}
export const CashierGiftCard: React.FunctionComponent<CashierGiftCardInterface> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const {
    isLoading,
    isCodeVerified,
    verifyCodeErrorMsg,
    verifyGiftCardCode,
    redeemGiftCard,
    redeemedGiftCard,
    redeemCardErrorMsg,
    reset
  } = store.RedeemGiftCardStore
  const { setShowBonusModal } = store.CashierStore
  const [cardNo, setCardNo] = useState('')
  const navigation = useNavigation()
  useEffect(() => {
    if (redeemedGiftCard) {
      if ((redeemedGiftCard?.bonusStatus || '').toLowerCase() !== 'pending') {
        navigation.navigate('CashierGiftCardStatus', {
          msg: `Your wallet has been credited with ${redeemedGiftCard?.bonusAmount} RCB. Check your Cashier page for more info`,
          status: 'success',
        })
      } else {
        setShowBonusModal(true, {
          ...redeemedGiftCard,
          bonusAmount: redeemedGiftCard?.bonusAmount || 0,
          bonusType: BonusType.VOUCHER
        })
      }
    }
    if (redeemCardErrorMsg) {
      navigation.navigate('CashierGiftCardStatus', {
        msg: redeemCardErrorMsg,
        status: 'failed',
      })
    }
    return () => {
      reset()
    }
  }, [redeemedGiftCard, redeemCardErrorMsg])
  const verifyCard = () => (
    <CustomTouchableOpacity disabled={isCodeVerified} onPress={() => verifyGiftCardCode(cardNo)}>
      <CustomText style={[styles.VerifyText, isCodeVerified && styles.VerifiedText]}>
        {isCodeVerified ? 'VERIFIED' : 'VERIFY'}
      </CustomText>
    </CustomTouchableOpacity>
  )
  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Redeem Gift Card'} />
      <CardView style={styles.Form}>
        <View style={styles.CardInput}>
          <BetterInput
            placeholder={'Enter Gift Card Code'}
            maxLength={10}
            value={cardNo}
            onChangeText={text => {
              setCardNo(text)
            }}
            rightIcon={verifyCard()}
            isError={verifyCodeErrorMsg}
            errorText={verifyCodeErrorMsg}
          />
        </View>
      </CardView>
      <View style={styles.GiftCardImgContainer}>
        <CustomImage source={getImage('image_gift_card')} style={styles.GiftCardImg} />
      </View>
      <View style={styles.Footer}>
        <CustomTouchableOpacity
          disabled={!isCodeVerified || isLoading}
          style={[styles.RedeemButton, isCodeVerified && styles.RedeemButtonSuccess]}
          onPress={() => redeemGiftCard(screenId, cardNo)}
        >
          {isLoading ? <ActivityIndicator color={colors.palette.white} /> : <CustomText style={styles.RedeemText}>REDEEM</CustomText>}
        </CustomTouchableOpacity>
      </View>
    </CustomSafeAreaView>
  )
})

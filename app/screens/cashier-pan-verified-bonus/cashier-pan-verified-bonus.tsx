import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity, LoadProgress, CustomLottieView, ScreenHeader } from '@components'
import { useStores } from '@models'

import bonusLottie from './assets/bonus-chest.json'
import { styles } from './cashier-pan-verified-bonus.styles'

interface PanVerifySuccessBonusProps {
  route: any
}

export const PanVerifySuccessBonus: React.FunctionComponent<PanVerifySuccessBonusProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const { releaseDocument } = props.route.params || {}
  const bonusReleaseDocType = (releaseDocument || 'KYC').toUpperCase()
  const { getPendingBonus, totalBonusAmount } = rootStore.CashierStore
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      await getPendingBonus(false, 'released')
      setLoading(false)
    })()
  }, [])

  const onPlayNowPress = () => { navigation.navigate('Home') }

  return (
    <View style={styles.FullFlex}>
      <ScreenHeader
        title={`${bonusReleaseDocType} Successfully Verified`}
        leftComponent={<View/>}
      />
      {isLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <View style={styles.FullFlex}>
          <View style={styles.CenterFlex}>
            <CustomLottieView style={styles.LottieView} source={bonusLottie} loop={true} autoPlay={true}/>
          </View>

          <View style={[styles.SuccessInfoContainer, styles.DataFieldWrapper]}>
            <CustomText style={styles.TotalText}>Good job! This is the total bonus you've claimed so far.</CustomText>
            <CustomText style={styles.AmountText}>₹ {totalBonusAmount}</CustomText>
          </View>

          <View style={styles.ButtonWrapper}>
            <CustomTouchableOpacity onPress={onPlayNowPress} style={styles.LobbyButton}>
              <CustomText style={styles.LobbyButtonText}>PLAY NOW</CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      )}
    </View>
  )
})

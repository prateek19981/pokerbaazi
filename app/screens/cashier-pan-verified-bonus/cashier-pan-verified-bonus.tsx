import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { LoadProgress, LottieView, ScreenHeader } from '@components'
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
  const bonusReleaseDocType = (releaseDocument || 'PAN').toUpperCase()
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
            <LottieView style={styles.LottieView} source={bonusLottie} loop={true} autoPlay={true}/>
          </View>

          <View style={styles.SuccessInfoContainer}>
            <View style={styles.DataFieldWrapper}>
              <View>
                <Text style={styles.BonusText}>{`+${totalBonusAmount} Real Cash Bonus`}</Text>
                <Text style={styles.TotalText}>This amount has been credited as bonus</Text>
              </View>
              <Text style={styles.AmountText}>₹ {totalBonusAmount}</Text>
            </View>
          </View>

          <View style={styles.ButtonWrapper}>
            <TouchableOpacity onPress={onPlayNowPress} style={styles.LobbyButton}>
              <Text style={styles.LobbyButtonText}>PLAY NOW</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  )
})

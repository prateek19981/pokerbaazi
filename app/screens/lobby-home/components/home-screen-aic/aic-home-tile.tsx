import React from 'react'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchable, CustomView, Icon, AicRenewComponent } from '@components'
import { makeStyles } from './aic-home-tile.styles'
import { colors } from '@theme'
import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export const AicHomeTile: React.FC = observer(() => {
  const store = useStores()
  const {aicMemberData} = store.AICStore
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const onPress = (): void => {
    navigation.navigate('AICDashboard')
  }

  if (!aicMemberData?.aicMember) return
  if (!aicMemberData?.aicActiveMember) return <AicRenewComponent isAicMember={true} amountSaved={aicMemberData?.totalBenefits}/>
  return (
    <CustomTouchable style={styles.MainContainer} onPress={onPress}>
      <CustomImageBackground style={styles.Container} source={getImage('image_aic_card_right_star_bg')}>
        <CustomView style={styles.LeftContainer}>
          <CustomText style={styles.SavingText}>{`₹${aicMemberData?.totalBenefits}`}</CustomText>
          <CustomView style={styles.Row}>
            <CustomText style={styles.PrimaryText}>
              ALL-IN CLUB savings
            </CustomText>
            <Icon name={'more-arrow'} size={8} />
          </CustomView>
        </CustomView>
        <CustomView style={styles.RightContainer}>
          <CustomImage source={getImage('image_aic_logo_glow')} style={styles.LogoLargeIcon} />
        </CustomView>
      </CustomImageBackground>
    </CustomTouchable>
  )
})

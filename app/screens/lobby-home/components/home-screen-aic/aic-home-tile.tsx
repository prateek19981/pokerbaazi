import React from 'react'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchable, CustomView, Icon, AicRenewComponent } from '@components'
import { makeStyles } from './aic-home-tile.styles'
import { colors } from '@theme'
import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'

export const AicHomeTile: React.FC = observer(() => {
  const store = useStores()
  const { aicMemberData } = store.AICStore
  const { showAicWidgetValueHome = 10 } = store.AppStaticConfigStore.aicConfig
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const onPress = (): void => {
    navigation.navigate('AICMain')
  }

  const isSavingsLow = aicMemberData?.totalBenefits < showAicWidgetValueHome

  if (aicMemberData?.aicMember && !aicMemberData?.aicActiveMember) return <AicRenewComponent isAicMember={true} amountSaved={aicMemberData?.totalBenefits}/>
  return (
    <CustomTouchable style={styles.MainContainer} onPress={onPress}>
      <CustomImageBackground style={styles.Container} source={getImage('image_aic_card_right_star_bg')}>
        <CustomView style={styles.LeftContainer}>
          {aicMemberData?.aicMember
            ? isSavingsLow
              ? <CustomView>
                <CustomText style={styles.SavingChestText}>{'Your savings chest is empty!'}</CustomText>
                <CustomText style={styles.SavingTextLessThan10}>
                  {'Play to start filling it with cashback\nand rewards.'}
                </CustomText>
              </CustomView>
              : <CustomText style={styles.SavingText}>{`₹${convertNumberToCommasKLC(aicMemberData?.totalBenefits)}`}</CustomText>
            : <CustomText style={styles.NonMemberText}>{'An Exclusive Club For The\nElites Of Poker'}</CustomText>
          }
          <CustomView style={styles.Row}>
            <CustomText style={styles.PrimaryText}>
              {aicMemberData?.aicMember ? 'Your ALL-IN CLUB savings' : 'Check out ALL-IN CLUB' }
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

import { getImage } from '@assets'
import { AicBanners, AICBenefitsInfoModal, AICInfoCards, CustomImage, CustomLinearGradient, CustomScrollView, CustomText, CustomView, GradientText, LoadProgress, ScreenHeader } from '@components'
import { AicBenefitsModalType } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './aic-benefits-screen.styles'
import { AicBenefitsResponse } from '../aic-screen'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const AICBenefitsScreen: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()

  const { getAicBenefits, openAicBenefitsModal, aicBenefitsModalType, closeAicBenefitsModal } = store.AICStore

  const [benefitsData, setBenefitsData] = useState<AicBenefitsResponse>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async() => {
      setIsLoading(true)
      const result = await getAicBenefits()
      !!result && setBenefitsData(result)
      setIsLoading(false)
    })()
  }, [])

  const onBackButtonPress = (): void => {
    navigation.goBack()
  }

  const openBenefitsModal = (modalType, data = {}): void => {
    openAicBenefitsModal(modalType, data)
    trackEventCleverTap(TRACK_EVENTS.AIC_BENEFITS_INFO_CLICKED, store.AuthStore, {
      source: 'dashboard',
      benefit_type: modalType
    })
  }

  const VerticleLines = () => (
    <CustomView style={styles.VerticleLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )

  const HeaderRow = (title) => (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.white00, colors.palette.black15]} style={styles.HeaderGradient} />
      {VerticleLines()}
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>
        {VerticleLines()}
      </CustomView>
      <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.black15, colors.palette.white00]} style={styles.HeaderGradient} />
    </CustomView>
  )

  const textGradientColor = [colors.palette.goldAE, 'rgba(174, 126, 30, 0.5)']

  return (
    <CustomView style={styles.MainContainer}>
      <CustomView>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title="ALL-IN CLUB Privileges" containerStyle={styles.HeaderStyle} />
      </CustomView>
      {isLoading ? (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
      ) : (
        <CustomScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          contentContainerStyle={styles.ScrollView}
        >
          <CustomView style={styles.HeaderContainer}>
            <CustomText style={styles.WelcomeText}>{'WELCOME TO'}</CustomText>
            <GradientText style={styles.AllInClubText} gradientColors={textGradientColor} useAngle={true} angle={180}>
              <CustomText style={styles.BoldText}>{'ALL-IN'}</CustomText>
              <CustomText>{' CLUB'}</CustomText>
            </GradientText>
            <CustomView>
              <CustomText style={styles.HeaderSubText}>
                <CustomText style={styles.DiamondIcon}>{'💎'}</CustomText>
                {' Experience Exclusivity Like Never Before'}
                <CustomText style={styles.DiamondIcon}>{'💎'}</CustomText>
              </CustomText>
            </CustomView>
          </CustomView>
          {!!Object.keys(benefitsData).length && (
            <>
              {HeaderRow('PRIVILEGES')}
              <AICInfoCards
                type={AicBenefitsModalType.POWER_UP}
                benefitsData={benefitsData}
                containerStyle={styles.PowerUpCard}
                onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.POWER_UP)}
              />
              <CustomView style={styles.CardsContainer}>
                {benefitsData.discountedTicketActive && (
                  <AICInfoCards
                    type={AicBenefitsModalType.DISCOUNTED_TICKETS}
                    benefitsData={benefitsData}
                    onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.DISCOUNTED_TICKETS)}
                  />
                )}
                <AICInfoCards
                  type={AicBenefitsModalType.WITHDRAWALS}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.WITHDRAWALS)}
                />
              </CustomView>
              <CustomView style={styles.CardsContainer}>
                <AICInfoCards
                  type={AicBenefitsModalType.RAKEBACK}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.RAKEBACK)}
                />
                <AICInfoCards
                  type={AicBenefitsModalType.SUPPORT}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.SUPPORT)}
                />
              </CustomView>
            </>
          )}
          {/* {HeaderRow('PRIVILEGES')} */}
          <AicBanners />
        </CustomScrollView>
      )}
      <AICBenefitsInfoModal aicBenefitsModalType={aicBenefitsModalType} onModalHide={closeAicBenefitsModal} benefitsData={benefitsData} />
    </CustomView>
  )
})

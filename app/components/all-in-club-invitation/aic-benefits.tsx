import { AICInfoCards, CustomLinearGradient, CustomText, CustomView } from '@components'
import { AicBenefitsModalType } from '@constants'
import { AicBenefitsResponse } from '@screens'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './aic-benefits.styles'

interface AICBenefitsProps {
  openAicBenefitsModal: FunctionType
  benefitsData: AicBenefitsResponse
}

export const AICBenefits: React.FC<AICBenefitsProps> = (props: AICBenefitsProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { openAicBenefitsModal, benefitsData } = props

  const VerticleLines = (): React.JSX.Element => (
    <CustomView style={styles.VerticleLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )

  const HeaderRow = (title): React.JSX.Element => (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.white00, colors.palette.black15]}
        style={styles.HeaderGradient}
      />
      {VerticleLines()}
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>{VerticleLines()}</CustomView>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.black15, colors.palette.white00]}
        style={styles.HeaderGradient}
      />
    </CustomView>
  )

  return (
    <CustomView style={styles.MainContainer} >
      {!!Object.keys(benefitsData).length && (
        <>
          {HeaderRow('PRIVILEGES')}
          <AICInfoCards
            type={AicBenefitsModalType.POWER_UP}
            benefitsData={benefitsData}
            containerStyle={styles.PowerUpCard}
            onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.POWER_UP)}
          />
          <CustomView style={styles.CardsContainer}>
            {benefitsData.discountedTicketActive && (
              <AICInfoCards
                type={AicBenefitsModalType.DISCOUNTED_TICKETS}
                benefitsData={benefitsData}
                onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.DISCOUNTED_TICKETS)}
              />
            )}
            <AICInfoCards
              type={AicBenefitsModalType.WITHDRAWALS}
              benefitsData={benefitsData}
              onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.WITHDRAWALS)}
            />
          </CustomView>
          <CustomView style={styles.CardsContainer}>
            <AICInfoCards
              type={AicBenefitsModalType.RAKEBACK}
              benefitsData={benefitsData}
              onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.RAKEBACK)}
            />
            <AICInfoCards
              type={AicBenefitsModalType.SUPPORT}
              benefitsData={benefitsData}
              onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.SUPPORT)}
            />
          </CustomView>
        </>
      )}
    </CustomView>
  )
}

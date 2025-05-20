import { CustomImageBackground, CustomPressable, CustomText, CustomView, Icon } from '@components'
import { styles } from './psl-eligibility-widget-item.styles'
import { colors } from '@theme'
import { DimensionValue } from 'react-native'
import { PSL_ELIGIBILITY_TYPE, useStores } from '@models'
import { useMemo } from 'react'
import { RootNavigation } from '@utils'
import { getImage } from '@assets'

export const PSLEligibiltyWidget = () => {
  const store = useStores()
  const PSLEligibility = store.PSLStore?.userEligibility

  const eligibilityTypeConfig = store.AppStaticConfigStore.pslConfig?.widgets?.eligibility ?? {}
  const { currentStep = 0, totalSteps = 1, eligibilityType = PSL_ELIGIBILITY_TYPE.NUM_OF_TOURNAMENTS } = PSLEligibility ?? {}

  const goToTournament = () => {
    RootNavigation.navigate('HomeTourney')
  }

  const { eligibilityConfig, currentPlaceHolderText, totalPlaceholderText, customAction } = useMemo(() => {
    const eligibilityConfig = eligibilityTypeConfig.tournament,
      currentPlaceHolderText = `${currentStep} tournament${currentStep > 1 ? 's' : ''}`,
      totalPlaceholderText = `${totalSteps} tournament${totalSteps > 1 ? 's' : ''}`,
      customAction = goToTournament

    // TODO - if more criterias are added - assign via switch or objectMap values here
    // Otherwise remove memo all together.

    return {
      eligibilityConfig,
      currentPlaceHolderText,
      totalPlaceholderText,
      customAction
    }
  }, [currentStep, totalSteps, eligibilityType])

  const progressWidth = totalSteps ? (`${Math.min(currentStep / totalSteps, 1) * 100}%` as DimensionValue) : undefined
  const progressSections = Array.from({ length: totalSteps })

  const renderProgressSections = (_: any, index: number) => {
    const stepCompleted = index < currentStep
    return (
      <CustomView style={styles.ProgressItem} key={`${index}`}>
        <CustomText style={stepCompleted ? styles.ProgressDoneText : styles.ProgressText}>{index + 1}</CustomText>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground style={styles.ImageBackground} source={getImage('psl_widget_bg_image2')}>
        <CustomText style={styles.TitleText}>{eligibilityConfig.title}</CustomText>
        <CustomText style={styles.SubtitleText}>{eligibilityConfig.description?.replace('{totalSteps}', totalPlaceholderText)}</CustomText>
        <CustomView style={styles.ProgressContainer}>
          <CustomView style={styles.ProgressBar}>
            {progressSections.map(renderProgressSections)}
            <CustomView style={[styles.ProgressDoneMask, { width: progressWidth }]} />
          </CustomView>
          <CustomView style={styles.DescRow}>
            <Icon name="info-circle" size={12} color={colors.palette.blue7C8} />
            <CustomText style={styles.ProgressDescText}>
              {/* TODO: Add a UTIL for this */}
              {eligibilityConfig.hint?.replace('{currentStep}', currentPlaceHolderText)}
            </CustomText>
          </CustomView>
        </CustomView>
        <CustomPressable style={styles.Button} onPress={customAction}>
          <CustomText style={styles.ButtonText}>{eligibilityConfig.buttonText}</CustomText>
        </CustomPressable>
      </CustomImageBackground>
    </CustomView>
  )
}

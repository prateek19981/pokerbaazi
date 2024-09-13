import { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { StoreRef } from '@models'
import { colors, darkColors, pokerTableLightColors } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { View } from 'react-native'
import { CustomFastText } from '../custom-native-components'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { makeStyles } from './skill-score-info-popup.styles'

const getBottomSheetData = (isDark: boolean = true): BottomSheetDialogProps => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return {
    header: '',
    message: '',
    children: null,
    enableDynamicSizing: true,
    snapPoints: [],
    handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
    backgroundStyle: styles.BottomSheetBackgroundStyle,
    animationConfigs: { duration: 300 },
    containerStyle: styles.BottomSheetContainerStyle,
    handleComponent: null
  } as BottomSheetDialogProps
}

interface ISkillScoreInfoPopupProps {
  isDark?: boolean
}

const SkillScoreInfoPopup = (props: ISkillScoreInfoPopupProps) => {
  const { isDark = true } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  return (
    <View style={styles.ParentContainer}>
      <View style={styles.HeaderContainer}>
        <CustomFastText style={styles.StatsHeader}>{'Skill Score'}</CustomFastText>
      </View>
      <BottomSheetScrollView style={styles.Container} contentContainerStyle={styles.ContentContainer} horizontal={false} showsVerticalScrollIndicator={false}>
        <CustomFastText style={styles.LeaderboardFormulaMainText}>{translate('pokerShots.skillScoreFormulaMainText')}</CustomFastText>
        <View style={styles.SkillScoreFormulaContainer}>
          <CustomFastText style={styles.LeaderboardFormulaSubText}>{translate('pokerShots.skillScoreFormula')}</CustomFastText>
        </View>
        <CustomFastText style={styles.LeaderboardFormulaSub2Text}>{translate('pokerShots.skillScoreFormulaVariables')}</CustomFastText>
        <CustomFastText style={styles.LeaderboardFormulaHelperText}>{translate('pokerShots.skillScoreFormulaHelperText')}</CustomFastText>
      </BottomSheetScrollView>
    </View>
  )
}

export const onPressSkillScoreInfo = (isDark: boolean) => {
  const data: BottomSheetDialogProps = { children: <SkillScoreInfoPopup isDark={isDark} /> }
  const bottomSheetData = getBottomSheetData(isDark)
  StoreRef.store.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, ...data })
}

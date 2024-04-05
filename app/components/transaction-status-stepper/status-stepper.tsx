import {
  calculateStepper
} from '@constants'
import { colors } from '@theme'
import React from 'react'
import { View } from 'react-native'
import { CustomText } from '../custom-native-components'
import CompletedCheck from './assets/completed-check.svg'
import { makeStyles } from './status-stepper.styles'
import { DATE_FORMAT, formatDate } from '@utils'
export const StatusStepper = ({ transactionTimeout, previousStatus, paymentStatus, processedDate }) => {
  const styles = makeStyles(colors)

  const stepperData = calculateStepper(previousStatus?.toLowerCase(), paymentStatus?.toLowerCase())
  const FirstIcon = stepperData[0][0]
  const SecondIcon = stepperData[0][1]

  return (
      <View style={styles.StepperParentContainer}>
        {stepperData[2] && !transactionTimeout && (
          <View style={styles.ProcessedTextContainer}>
            <CustomText style={styles.ProcessedText}>Processed by </CustomText>
            <CustomText style={styles.ProcessedDateText}>{formatDate(processedDate, DATE_FORMAT.Do_MMM) + ', ' + formatDate(processedDate, DATE_FORMAT.hh_mm_A)}</CustomText>
          </View>
        )}
        <View style={styles.StepperContainer}>
          <View style={styles.CheckContainer}>
            <CompletedCheck />
          </View>
          <View style={[styles.StatusLine, { backgroundColor: stepperData[3][0] }]} />
          <View style={styles.CheckContainer}>{<FirstIcon/>}</View>
          <View style={[styles.StatusLine, { backgroundColor: stepperData[3][1] }]} />

          <View style={styles.CheckContainer}>{<SecondIcon/>}</View>
        </View>
        <View style={styles.StatusContainer}>
          <CustomText style={styles.StatusText}>Withdrawal Placed</CustomText>
          <CustomText style={[styles.StatusText, { color: stepperData[3][0] }]}>{stepperData[1][0]}</CustomText>
          <CustomText style={[styles.StatusText, { color: stepperData[3][1] }]}>{stepperData[1][1]}</CustomText>
        </View>
      </View>
  )
}

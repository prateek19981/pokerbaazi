import React, { useMemo, useRef, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useRoute } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomTouchableOpacity, ScreenHeader, LoadProgress } from '@components'
import { addCommasToNumber, CaptureShot } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { SnackbarStatus } from '@constants'
import { Sentry } from '@services'

import { makeStyles } from './declaration-form.styles'

export interface DeclarationFormProps {}

interface RouteParams {
  params:{
    depositLimitFields:any
  }
}

export const DeclarationForm: React.FunctionComponent<DeclarationFormProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const route = useRoute() as RouteParams
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const containerRef = useRef(null)

  const [loading, setLoading] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const updatedLimits = useMemo(() => {
    const limits = {}
    route.params.depositLimitFields.forEach((item) => {
      if (item.title === 'Limit/Day') {
        item.fields.forEach((type) => { limits[type.header + '/day'] = type.value })
      } else if (item.title === 'Limit/Week') {
        item.fields.forEach((type) => { limits[type.header + '/week'] = type.value })
      } else if (item.title === 'Limit/Month') {
        item.fields.forEach((type) => { limits[type.header + '/month'] = type.value })
      } else if (item.title === 'Limit/Transaction') {
        item.fields.forEach((type) => { limits[type.header] = type.value })
      }
    })
    return limits
  }, [])

  const onSubmit = useRef(() => {
    CaptureShot.captureRef(containerRef.current, {
      format: 'jpg',
      quality: 0.7

    }).then(async (uri: string) => {
      setLoading(true)
      await store.ResponsibleGamingStore.DepositLimitStore.postDeclarationImage(uri, updatedLimits)
      setLoading(false)

    }).catch((err) => {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'emptyStateMessages.somethingWentWrong' })
      Sentry.log('Error', err)
    })
  }).current

  const updatedLimitsKeys = Object.keys(updatedLimits)

  return (
    <>
      <ScreenHeader title={'Declaration Form'} />
      <CaptureShot.ViewShot style={styles.Container}>
        <ScrollView style={styles.ScrollView}>
          <View style={styles.SubContainer} ref={containerRef} collapsable={false}>
            <Text style={styles.DeclarationText}>
              I <Text style={styles.UserText}>{firstName + ' ' + lastName}</Text> known via username
              <Text style={styles.UserText}> {userNickname}</Text> here by declare that I am increasing below limit(s) to
            </Text>
            <View style={styles.DataList}>
              {
                updatedLimitsKeys.map((key, index) => (
                  <View key={key} style={index === updatedLimitsKeys.length - 1 ? styles.DataContainerNoBorder : styles.DataContainer}>
                    <Text style={styles.DataKey}>{key}</Text>
                    <Text style={styles.DataText}>₹{addCommasToNumber(updatedLimits[key])}</Text>
                  </View>
                ))
              }
            </View>
            <View style={styles.TermsContainer}>
              <Text style={styles.TermsTitle}>Terms and conditions</Text>
              <Text style={styles.TermsText}>
                {translate(`responsibleGaming.responsibleGamingDeclaration.depositLimit`)}
              </Text>
              <View style={styles.CheckBoxContainer}>
                <CustomTouchableOpacity onPress={() => setAcceptedTerms((prev) => !prev)} style={styles.CheckBox}>
                  {acceptedTerms ? <View style={styles.Check} /> : null}
                </CustomTouchableOpacity>
                <Text style={styles.AcceptText}>
                  I <Text style={styles.BoldText}>{firstName + ' ' + lastName}</Text>, have read and agreed to terms and conditions.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
        <CardView style={styles.FooterContainer}>
          <CustomTouchableOpacity
            disabled={!acceptedTerms}
            onPress={onSubmit}
            style={[styles.ButtonContainer, !acceptedTerms && styles.DisableButton]}
          >
            <Text style={styles.ButtonText}>CONFIRM</Text>
          </CustomTouchableOpacity>
          <Text style={styles.FooterText}>Please read terms and conditions to activate this button.</Text>
        </CardView>
      </CaptureShot.ViewShot>
      { loading ? (<View style={styles.LoaderContainer}><LoadProgress /></View>) : null }
    </>
  )
})

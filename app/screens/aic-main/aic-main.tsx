import { CustomView, LoadProgressV2, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef } from 'react'
import { AICDashboard } from '../aic-dashboard'
import { AICScreen } from '../aic-screen'
import { makeStyles } from './aic-main.styles'
import { useNavigation } from '@react-navigation/core'

export const AICMain: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const shouldFetchData = useRef(true)

  const { aicMemberAPIData, isAicDataFetched } = store.AICStore
  const { isLoadingAicDetails } = store.UserStore

  const fetchData = (): void => {
    store.UserStore.getActivePromotions('Home', { aic_member_data: true })
  }

  useEffect(() => {
    if (!isLoadingAicDetails && !isAicDataFetched) {
      if (shouldFetchData.current) fetchData()
      else navigation.goBack()
    } else if (isLoadingAicDetails) {
      shouldFetchData.current = false
    }
  }, [isLoadingAicDetails, isAicDataFetched])

  if (!isAicDataFetched) {
    return (
      <CustomView style={styles.MainContainer}>
        {isLoadingAicDetails && <LoadProgressV2 containerStyle={styles.AbsoluteCenter} />}
        <ScreenHeader backButtonColor={colors.palette.gre7A7} containerStyle={[styles.HeaderStyle, styles.ScreenHeaderContainer]} />
      </CustomView>
    )
  } else if (aicMemberAPIData?.aicActiveMember) {
    return <AICDashboard />
  } else {
    return <AICScreen />
  }
})

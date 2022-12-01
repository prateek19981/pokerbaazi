import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './personalised-targets-target-details.styles'
import { PersonalisedTargetExpiredTargetDetails } from '../personalised-targets-expired-targets'
import { PersonalisedTargetActiveTargetDetails } from './personalised-targets-target-details-active-target-details'

export enum MILESTONE_STATUS {
  COMPLETED = 'completed',
  IN_PROGRESS = 'inProgress',
  NOT_STARTED = 'notStarted',
}

type PersonalisedTargetDetailsProps = {
  route: { params: { targetId: number | string } }
}

export const PersonalisedTargetDetails = observer((props: PersonalisedTargetDetailsProps) => {
  const { targetId = 0 } = props.route?.params || {}

  const store = useStores()

  const { targetDetails } = store.PersonalisedTargetStore

  const [isLoading, setLoading] = useState(true)

  const getTargetDetailsData = async () => {
    setLoading(true)
    await store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    setLoading(false)
  }

  useEffect(() => {
    getTargetDetailsData()
  }, [targetId])

  useEffect(() => {
    return () => {
      store.PersonalisedTargetStore.resetTargetDetails()
    }
  }, [])

  const NoTargetDetailsView = useCallback(() => {
    if (isLoading) {
      return null
    }
    return (
      <GenericErrorLottie
        detail={translate(`personalisedTarget.targetIsNoMoreAvailable`)}
        lottieSource={images.image_no_results}
        isImage={true}
        isLottie={false}
      />
    )
  }, [isLoading])

  return (
    <CustomImageBackground source={images.target_details_bg} style={styles.ImageBackground}>
      <ScreenHeader containerStyle={styles.Header} title={'Mission Details'} />
      {targetDetails ? (
        <>{targetDetails.isExpired ? <PersonalisedTargetExpiredTargetDetails targetId={targetId} /> : <PersonalisedTargetActiveTargetDetails targetId={targetId} />}</>
      ) : <NoTargetDetailsView />}
      {isLoading ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
    </CustomImageBackground>
  )
})

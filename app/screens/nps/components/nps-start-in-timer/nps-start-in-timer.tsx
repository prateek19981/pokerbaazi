import { getImage } from '@assets'
import { NPSPhase } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { ImageBackground } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { makeStyles } from './nps-start-in-timer.styles'
import { PreTimer } from './pre-timer'

export const NpsStartInTimer: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { updatedNpsPhase, npsPostStaticDetails }: { npsPostStaticDetails: ObjectTypeString; updatedNpsPhase: FunctionType } =
    store.NPSStore

  return (
    <LinearGradient
      colors={[colors.palette.greyB60A, colors.palette.greyB61F, colors.palette.greyB60A]}
      locations={[0, 0.5029, 1]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 0 }}
      style={styles.Container}
    >
      <ImageBackground resizeMode={'contain'} style={styles.StartsInBadgeView} source={getImage('image_nps_start_in')}>
        <PreTimer
          cooldownDate={npsPostStaticDetails?.duringNpcStartDate}
          screenId={'npsPreTimer'}
          timerEndHandler={() => {
            updatedNpsPhase(NPSPhase.DURING)
          }}
        />
      </ImageBackground>
    </LinearGradient>
  )
})

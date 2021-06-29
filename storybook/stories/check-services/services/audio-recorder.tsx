import React, { memo, useMemo, useState } from 'react'
import { Alert, Text, TouchableOpacity, ActivityIndicator, View } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../check-services.styles'
import { BetterInput, SwipeModal } from '@components'
import { colors } from '@theme'
import {
  onStartRecord,
  onStopRecord,
  onPauseRecord,
  onResumeRecord,
  onStartPlay,
  onPausePlay,
  onResumePlay,
  onStopPlay,
} from '../../../../app/utils/audio-recorder'
import { Device } from '@utils'

const SECTION = [
  {
    section: 'Record',
    data: [
      { text: 'Record', func: onStartRecord },
      { text: 'Pause', func: onPauseRecord },
      { text: 'Resume', func: onResumeRecord },
      { text: 'Stop', func: onStopRecord },
    ],
  },
  {
    section: 'Play',
    data: [
      { text: 'Play', func: onStartPlay },
      { text: 'Pause', func: onPausePlay },
      { text: 'Resume', func: onResumePlay },
      { text: 'Stop', func: onStopPlay },
    ],
  },
]
interface AudioRecorder {}
export const AudioRecorderService: React.FunctionComponent<AudioRecorder> = () => {
  const [visible, setVisible] = useState(false)
  const hide = () => setVisible(false)
  return (
    <>
      <Box
        title={'AudioRecorder'}
        headerRight={
          <TouchableOpacity onPress={() => setVisible(true)}>
            <Text>Open</Text>
          </TouchableOpacity>
        }
      />
      <SwipeModal
        isVisible={visible}
        animationOffset={-500}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View
          style={{
            backgroundColor: colors.palette.white,
            height: 500,
            borderTopLeftRadius: 35,
            borderTopRightRadius: 35,
            paddingTop: 10,
          }}
        >
          {SECTION.map(({ section, data }) => (
            <View key={section}>
              <Text style={{ fontSize: 24, textAlign: 'center', marginTop: 8 }}>{section}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                {data.map(({ text, func }) => (
                  <TouchableOpacity
                    key={section + text}
                    style={{
                      borderRadius: 5,
                      height: 50,
                      backgroundColor: colors.palette.blue04,
                      justifyContent: 'center',
                      alignItems: 'center',
                      margin: 8,
                      width: '40%',
                    }}
                    onPress={func}
                  >
                    <Text style={{ color: colors.palette.white }}>{text}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
      </SwipeModal>
    </>
  )
}

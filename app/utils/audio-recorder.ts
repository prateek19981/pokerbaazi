import AudioRecorderPlayer from 'react-native-audio-recorder-player'

const audioRecorderPlayer = new AudioRecorderPlayer()

const onStartRecord = async () => {
  const result = await audioRecorderPlayer.startRecorder()
  audioRecorderPlayer.addRecordBackListener(e => {
    const data = {
      recordSecs: e.currentPosition,
      recordTime: audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
    }
  })
  console.log(result)
}

const onPauseRecord = async () => {
  await audioRecorderPlayer.pauseRecorder()
}

const onResumeRecord = async () => {
  await audioRecorderPlayer.resumeRecorder()
}

const onStopRecord = async () => {
  const result = await audioRecorderPlayer.stopRecorder()
  audioRecorderPlayer.removeRecordBackListener()
  console.log(result)
}

const onStopPlay = async () => {
  console.log('onStopPlay')
  audioRecorderPlayer.stopPlayer()
  audioRecorderPlayer.removePlayBackListener()
}

const onStartPlay = async () => {
  console.log('onStartPlay')
  const msg = await audioRecorderPlayer.startPlayer()
  audioRecorderPlayer.addPlayBackListener(e => {
    const data = {
      currentPositionSec: e.currentPosition,
      currentDurationSec: e.duration,
      playTime: audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
      duration: audioRecorderPlayer.mmssss(Math.floor(e.duration)),
    }
    if (e.currentPosition === e.duration) {
      onStopPlay()
    }
  })
}

const onPausePlay = async () => {
  await audioRecorderPlayer.pausePlayer()
}

const onResumePlay = async () => {
  await audioRecorderPlayer.resumePlayer()
}

export {
  onStartRecord,
  onStopRecord,
  onPauseRecord,
  onResumeRecord,
  onStartPlay,
  onPausePlay,
  onResumePlay,
  onStopPlay
}

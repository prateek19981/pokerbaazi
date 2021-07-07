import AudioRecorderPlayer from 'react-native-audio-recorder-player'

const audioRecorderPlayer = new AudioRecorderPlayer()
const MAX_RECORD_TIME = 10500

class Recorder {
  audioRecorderPlayer: AudioRecorderPlayer
  playing: boolean
  path: string | null
  constructor() {
    this.audioRecorderPlayer = new AudioRecorderPlayer()
    this.playing = false
    this.path = null
  }

  onStopRecord = async () => {
    const result = await this.audioRecorderPlayer.stopRecorder()
    this.audioRecorderPlayer.removeRecordBackListener()
    console.log(result)
  }

  onStartRecord = async (cb, stop = true) => {
    const result = await this.audioRecorderPlayer.startRecorder()
    this.audioRecorderPlayer.addRecordBackListener(e => {
      const data = {
        recordSecs: e.currentPosition,
        recordTime: this.audioRecorderPlayer.mmss(Math.floor(e.currentPosition)),
      }
      cb(data.recordSecs)
      if (data.recordSecs > MAX_RECORD_TIME && stop) {
        this.onStopRecord()
      }
    })
    console.log(result)
  }

  onPauseRecord = async () => {
    await this.audioRecorderPlayer.pauseRecorder()
  }

  onResumeRecord = async () => {
    await this.audioRecorderPlayer.resumeRecorder()
  }

  onStopPlay = async () => {
    console.log('onStopPlay')
    this.playing = false
    this.path = null
    this.audioRecorderPlayer.stopPlayer()
    this.audioRecorderPlayer.removePlayBackListener()
  }

  onStartPlay = async (path, cb) => {
    if (this.playing) {
      this.onStopPlay()
    }
    const msg = await this.audioRecorderPlayer.startPlayer(path)
    this.playing = true
    this.path = path
    this.audioRecorderPlayer.addPlayBackListener(e => {
      const data = {
        currentPositionSec: e.currentPosition,
        currentDurationSec: e.duration,
        playTime: this.audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
        duration: this.audioRecorderPlayer.mmssss(Math.floor(e.duration)),
      }
      cb(data.currentDurationSec, data.currentPositionSec, msg)
      if (e.currentPosition === e.duration) {
        this.onStopPlay()
      }
    })
  }

  onPausePlay = async () => {
    await this.audioRecorderPlayer.pausePlayer()
  }

  onResumePlay = async () => {
    await this.audioRecorderPlayer.resumePlayer()
  }
}

export const AudioRecorder = new Recorder()
// const onStopRecord = async () => {
//   const result = await audioRecorderPlayer.stopRecorder()
//   audioRecorderPlayer.removeRecordBackListener()
//   console.log(result)
// }
//
// const onStartRecord = async (cb, stop = true) => {
//   const result = await audioRecorderPlayer.startRecorder()
//   audioRecorderPlayer.addRecordBackListener(e => {
//     const data = {
//       recordSecs: e.currentPosition,
//       recordTime: audioRecorderPlayer.mmss(Math.floor(e.currentPosition)),
//     }
//     cb(data.recordSecs)
//     if (data.recordSecs > MAX_RECORD_TIME && stop) {
//       onStopRecord()
//     }
//
//   })
//   console.log(result)
// }
//
// const onPauseRecord = async () => {
//   await audioRecorderPlayer.pauseRecorder()
// }
//
// const onResumeRecord = async () => {
//   await audioRecorderPlayer.resumeRecorder()
// }
//
// const onStopPlay = async () => {
//   console.log('onStopPlay')
//   audioRecorderPlayer.stopPlayer()
//   audioRecorderPlayer.removePlayBackListener()
// }
//
// const onStartPlay = async (path, cb) => {
//   const msg = await audioRecorderPlayer.startPlayer(path)
//   audioRecorderPlayer.addPlayBackListener(e => {
//     const data = {
//       currentPositionSec: e.currentPosition,
//       currentDurationSec: e.duration,
//       playTime: audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
//       duration: audioRecorderPlayer.mmssss(Math.floor(e.duration)),
//     }
//     cb(data.currentDurationSec, data.currentPositionSec, msg)
//     if (e.currentPosition === e.duration) {
//       onStopPlay()
//     }
//   })
// }
//
// const onPausePlay = async () => {
//   await audioRecorderPlayer.pausePlayer()
// }
//
// const onResumePlay = async () => {
//   await audioRecorderPlayer.resumePlayer()
// }

// export const AudioRecorder = {
//   onStartRecord,
//   onStopRecord,
//   onPauseRecord,
//   onResumeRecord,
//   onStartPlay,
//   onPausePlay,
//   onResumePlay,
//   onStopPlay
// }

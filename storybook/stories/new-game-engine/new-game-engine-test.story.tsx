import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SfsConnector } from '../../../app/services/connector-sfs'
import { storiesOf } from '@storybook/react-native'
import { Button } from '@components'
import * as CONSTANTS from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import {
  ADVANCE_PLAYER_ACTION_REQUEST,
  CHATING_REQUEST,
} from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
const userAction = [
  { action: 'Call', actionId: 4 },
  { action: 'Check', actionId: 3 },
  { action: 'Fold', actionId: 7 },
  { action: 'Raise', actionId: 5 },
]

const advanceAction = [
  { action: 'Check', actionId: 3 },
  { action: 'Check/Fold', actionId: 8 },
  { action: 'Call Any', actionId: 9 },
  { action: 'Fold Any', actionId: 10 },
]

storiesOf('New Game Engine', module).add('New Game Engine', () => {
  const sfsConnector = useRef(null)
  const [showTakeSeat, setTakeSeat] = useState(false)
  const [zoom, setZoomList] = useState([])
  const [cashList, setCashList] = useState([])
  const sfs2TimerRef = useRef(null)
  const [isZoomRoom, setZoomRoom] = useState(false)

  function onConnectionLost(evtParams) {
    const reason = evtParams.reason
    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        console.error('A disconnection occurred due to inactivity')
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        console.error('You have been kicked by the moderator')
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        console.error('You have been banned by the moderator')
      } else {
        console.error('A disconnection occurred due to unknown reason; please check the server log')
      }
    } else {
    }
  }

  function getConnection(evtParams: any) {
    console.log(evtParams, 'evtParamss story')
    if (evtParams.success) {
      sfsConnector.current.loginRequest('user542', 'test123')
      console.info('Connected to SmartFoxServer 2X!')
    } else {
      console.info('Connection failed. Is the server running at all?')
    }
  }
  function parseResponse(eventName, params) {
    // eventName !== 'lobby.lobby_details' && console.log(eventName, params)
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      if (eventName !== 'lobby.lobby_details') {
        console.log(eventName, JSON.stringify(parsedResult, null, 2))
      }
      // setRespData([...responseData, JSON.stringify(parsedResult, null, 2)])
      if (eventName === 'lobby.lobby_details' && !zoom.length) {
        const data = parsedResult.configData['1'] ? Object.values(parsedResult.configData['1']['1']) : []
        setZoomList([...parsedResult.mainLobbyZoomSharedData['11']['1'], ...data])
      } else if (eventName === CONSTANTS.LOBBY_ROOM_DETAILS) {
        setCashList(parsedResult.roomList)
      } else if (eventName === CONSTANTS.RESERVE_SEAT) {
        setTakeSeat(true)
      }
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
    }
  }
  function handleExtensionResponse(evtParams: any) {
    switch (evtParams.cmd) {
      case CONSTANTS.ROOM_DETAILS_REQUEST:
        parseResponse(CONSTANTS.ROOM_DETAILS, evtParams.params)
        break

      case CONSTANTS.GAME_INIT_REQUEST:
        parseResponse(CONSTANTS.GAME_INIT, evtParams.params)
        break

      case CONSTANTS.SEAT_INFO_REQUEST:
        parseResponse(CONSTANTS.SEAT_INFO, evtParams.params)
        break

      case CONSTANTS.POT_INFO_REQUEST:
        parseResponse(CONSTANTS.POT_INFO, evtParams.params)
        break

      case CONSTANTS.SEAT_REQUEST:
        parseResponse(CONSTANTS.SEAT, evtParams.params)
        break

      case CONSTANTS.GAME_START_REQUEST:
        parseResponse(CONSTANTS.GAME_START, evtParams.params)
        break

      case CONSTANTS.HOLE_CARDS_REQUEST:
        parseResponse(CONSTANTS.HOLE_CARDS, evtParams.params)
        break

      case CONSTANTS.USER_TURN_REQUEST:
        parseResponse(CONSTANTS.USER_TURN, evtParams.params)
        break

      case CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST:
        parseResponse(CONSTANTS.ADVANCE_PLAYER_ACTION, evtParams.params)
        break

      case CONSTANTS.DEALER_CARDS_REQUEST:
        parseResponse(CONSTANTS.DEALER_CARDS, evtParams.params)
        break

      case CONSTANTS.WINNER_INFO_REQUEST:
        parseResponse(CONSTANTS.WINNER_INFO, evtParams.params)
        break

      case CONSTANTS.GAME_READY_REQUEST:
        parseResponse(CONSTANTS.GAME_READY, evtParams.params)
        break

      case CONSTANTS.HAND_STRENGTH_REQUEST:
        parseResponse(CONSTANTS.HAND_STRENGTH, evtParams.params)
        break

      case CONSTANTS.WAIT_LIST_STATUS_REQUEST:
        parseResponse(CONSTANTS.WAIT_LIST_STATUS, evtParams.params)
        break

      case CONSTANTS.PLAYER_INFO_REQUEST:
        parseResponse(CONSTANTS.PLAYER_INFO, evtParams.params)
        break

      case CONSTANTS.REQUEST_STATUS_REQUEST:
        parseResponse(CONSTANTS.REQUEST_STATUS, evtParams.params)
        break

      case CONSTANTS.RESERVE_SEAT_REQUEST:
        parseResponse(CONSTANTS.RESERVE_SEAT, evtParams.params)
        break

      case CONSTANTS.TAKE_SEAT_REQUEST:
        parseResponse(CONSTANTS.TAKE_SEAT, evtParams.params)
        break

      case CONSTANTS.LEAVE_SEAT_REQUEST:
        parseResponse(CONSTANTS.LEAVE_SEAT, evtParams.params)
        break

      case CONSTANTS.TOPUP_LOAD_REQUEST:
        parseResponse(CONSTANTS.TOPUP_LOAD, evtParams.params)
        break

      case CONSTANTS.TOPUP_REQUEST:
        parseResponse(CONSTANTS.TOPUP, evtParams.params)
        break

      case CONSTANTS.CHATING_REQUEST:
        parseResponse(CONSTANTS.CHATTING, evtParams.params)
        break

      case CONSTANTS.SMILY_REQUEST:
        parseResponse(CONSTANTS.SMILY, evtParams.params)
        break

      case CONSTANTS.USERS_PROFIT_LOSS_REQUEST:
        parseResponse(CONSTANTS.USER_PROFIT_LOSS, evtParams.params)
        break

      case CONSTANTS.USER_STATISTICS_REQUEST:
        parseResponse(CONSTANTS.USER_STATISTICS, evtParams.params)
        break

      case CONSTANTS.SITOUT_REQUEST:
        parseResponse(CONSTANTS.SITOUT, evtParams.params)
        break

      case CONSTANTS.WAITING_LIST_REQUEST:
        parseResponse(CONSTANTS.WAITING_LIST, evtParams.params)
        break

      case CONSTANTS.SHOW_CARDS_REQUEST:
        parseResponse(CONSTANTS.SHOW_CARDS, evtParams.params)
        break

      case CONSTANTS.AUTO_POST_BB_REQUEST:
        parseResponse(CONSTANTS.AUTO_POST_BB, evtParams.params)
        break

      case CONSTANTS.USER_ACTION_REQUEST:
        parseResponse(CONSTANTS.USER_ACTION, evtParams.params)
        break

      case CONSTANTS.RIT_REQUEST:
        parseResponse(CONSTANTS.RIT, evtParams.params)
        break

      case CONSTANTS.PLAYER_NOTES_REQUEST:
        parseResponse(CONSTANTS.PLAYER_NOTES, evtParams.params)
        break

      case CONSTANTS.STRADDLE_REQUEST:
        parseResponse(CONSTANTS.STRADDLE, evtParams.params)
        break

      case CONSTANTS.JOIN_GAME_REQUEST:
        parseResponse(CONSTANTS.JOIN, evtParams.params)
        break

      case CONSTANTS.TABLE_QUIT_REQUEST:
        parseResponse(CONSTANTS.QUIT_TABLE, evtParams.params)
        break

      case CONSTANTS.LOBBY_REQUEST_STATUS:
        console.info('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        // console.info('lobby.request_dummy')
        break

      case CONSTANTS.LOBBY_DETAILS_REQUEST:
        parseResponse(CONSTANTS.LOBBY_DETAILS_REQUEST, evtParams.params)
        break

      case 'lobby.roomDetails':
        parseResponse('lobby.roomDetails', evtParams.params)
        break
      default:
        parseResponse(evtParams.cmd, evtParams.params)
    }
  }

  const getZoomDetails = () => {
    sfsConnector.current.getLobbyDetails(11)
  }

  const chatMessage = () => {
    if (isZoomRoom) {
      sfsConnector.current.chatRequest('sadasdsad', sfsConnector.current.sfs.lastJoinedRoom)
    } else {
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        message: 'test test',
      })
      data.putUtfString('data', params)
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(CHATING_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
      )
    }
  }

  const onLogin = (evtparams) => {
    console.log('on login sfs2', evtparams)
    sfsConnector.current.sfs2.enableLagMonitor(true, 3)
  }
  const onLoginError = () => {
    console.log('Login Error')
  }

  const onConnection = (evtParams) => {
    console.log(evtParams, 'evtParamss')
    if (evtParams.success) {
      const data = new SFS2X.SFSObject()
      const res = JSON.stringify({
        userName: 'user542',
        password: 'test123',
        sessionId: sfsConnector.current.sessionId,
        userId: 0,
      })
      data.putUtfString('data', res)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this)
      sfsConnector.current.sfs2.send(new SFS2X.LoginRequest('user542', 'test123', data))
      console.info('Connected to SmartFoxServer 2X!')
    } else {
      console.info('Connection failed. Is the server running at all?')
    }
  }

  const _onConnectionLost = (evtParams) => {
    const reason = evtParams.reason
    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        console.error('A disconnection occurred due to inactivity sfws2')
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        console.error('You have been kicked by the moderator sfs2')
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        console.error('You have been banned by the moderator sfs2')
      } else {
        console.error('A disconnection occurred due to unknown reason; please check the server log sfs2')
      }
    } else {
    }
  }

  const onPingPong = () => {
    sfsConnector.current.sfs2.send(new SFS2X.ExtensionRequest('lobby.dummy', null))
    // console.log('PING PONG SFS2')
  }
  const connectToOtherServer = () => {
    if (!sfsConnector.current.sfs2) {
      const config = {
        host: '3.7.76.141',
        port: 8081,
        zone: 'PokerGame',
        // debug: true,
      }

      // Create SmartFox client instance
      sfsConnector.current.sfs2 = new SFS2X.SmartFox(config)

      // Add event listeners
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.CONNECTION, onConnection, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, _onConnectionLost, this)
      // sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this);
      // sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this);
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.PING_PONG, onPingPong, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, handleExtensionResponse, this)

      // Connect to SFS2X
      sfsConnector.current.sfs2.connect()
    }
  }

  const onRoomJoined = (evt) => {
    // const parsedResult = JSON.parse(evt.getUtfString('data'))
    console.log('room joined', evt)
    // if (isZoomRoom) {
    // sfsConnector.current.joinZoomGameRequest(30)
    // }
  }

  const onRoomJoinError = () => {
    console.log('not joining')
  }

  const onJoinRoom = (roomName, joinRoom = true, isZoomGame = false) => {
    connectToOtherServer()
    if (joinRoom) {
      if (isZoomGame) {
        sfsConnector.current.joinRoomRequest(roomName)
        setZoomRoom(true)
      } else {
        sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
        sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
        sfsConnector.current.sfs2.send(new SFS2X.JoinRoomRequest(roomName))
        setZoomRoom(false)
      }
    } else {
      sfsConnector.current.getRoomDetails(roomName)
    }
  }

  const sfs2AllListeners = () => {
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.CONNECTION, onConnection, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, onConnectionLost, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.PING_PONG, onPingPong, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, handleExtensionResponse, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
    sfsConnector.current.sfs2.removeEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
  }
  useEffect(() => {
    sfsConnector.current = new SfsConnector(8080)
    sfsConnector.current.initSFS('user789', 'test123', getConnection, onConnectionLost, handleExtensionResponse)
    return () => {
      sfsConnector.current.removeAllListeners()
      sfs2TimerRef.current && clearInterval(sfs2TimerRef.current)
      sfs2AllListeners()
    }
  }, [])

  const leaveGame = () => {
    if (isZoomRoom) {
      sfsConnector.current.sfs.send(
        new SFS2X.ExtensionRequest('zoomgame.leave_game', null, sfsConnector.current.sfs.lastJoinedRoom),
      )
    } else {
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(CONSTANTS.LEAVE_SEAT_REQUEST, null, sfsConnector.current.sfs2.lastJoinedRoom),
      )
    }
  }
  const reserveSeat = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: 3,
      reserveAnySeat: false,
      reserve: true,
    })
    data.putUtfString('data', params)
    sfsConnector.current.sfs2.send(
      new SFS2X.ExtensionRequest(CONSTANTS.RESERVE_SEAT_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }

  const takeSeat = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: 3,
      buyinAmount: 100,
    })
    data.putUtfString('data', params)
    sfsConnector.current.sfs2.send(
      new SFS2X.ExtensionRequest(CONSTANTS.TAKE_SEAT_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  const callUserAction = (id) => {
    const data = new SFS2X.SFSObject()
    const actionParam = isZoomRoom ? 'actionId' : 'userAction'
    const params = JSON.stringify({
      userAction: id,
      betAmount: id === 5 ? 4 : 0,
    })
    data.putUtfString('data', params)
    if (isZoomRoom) {
      console.log(params, 'params')

      sfsConnector.current.sfs.send(
        new SFS2X.ExtensionRequest(
          CONSTANTS.USER_ACTION_REQUEST || 'zoomgame.player_action',
          data,
          sfsConnector.current.sfs.lastJoinedRoom,
        ),
      )
    } else {
      console.log(params, 's')
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(CONSTANTS.USER_ACTION_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
      )
    }
  }
  const callAdvanceAction = (id) => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      actionType: id,
    })
    data.putUtfString('data', params)
    if (isZoomRoom) {
      sfsConnector.current.sfs.send(
        new SFS2X.ExtensionRequest('zoomgame.player_advance_action', data, sfsConnector.current.sfs.lastJoinedRoom),
      )
    } else {
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(
          CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST,
          data,
          sfsConnector.current.sfs2.lastJoinedRoom,
        ),
      )
    }
  }
  const handHistory = () => {
    const connector = isZoomRoom ? sfsConnector.current.sfs : sfsConnector.current.sfs2
    connector.send(
      new SFS2X.ExtensionRequest(CONSTANTS.GAME_HAND_HISTORY, null, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  const userStats = () => {
    if (isZoomRoom) {
      sfsConnector.current.userStatisticsRequest(sfsConnector.current.sfs.lastJoinedRoom)
    } else {
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(CONSTANTS.USER_STATISTICS_REQUEST, null, sfsConnector.current.sfs2.lastJoinedRoom),
      )
    }
  }
  const sitOut = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: true,
      sitOutType: 2,
    })
    data.putUtfString('data', params)
    sfsConnector.current.sfs2.send(
      new SFS2X.ExtensionRequest(CONSTANTS.SITOUT_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  const joinBackGame = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: false,
      sitOutType: 0,
    })
    data.putUtfString('data', params)
    sfsConnector.current.sfs2.send(
      new SFS2X.ExtensionRequest(CONSTANTS.JOIN_GAME_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  const quitTable = () => {
    const connector = isZoomRoom ? sfsConnector.current.sfs : sfsConnector.current.sfs2

    connector.send(
      new SFS2X.ExtensionRequest(CONSTANTS.TABLE_QUIT_REQUEST, null, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }

  const handStrength = () => {
    const connector = isZoomRoom ? sfsConnector.current.sfs : sfsConnector.current.sfs2

    connector.send(
      new SFS2X.ExtensionRequest(CONSTANTS.HAND_STRENGTH_REQUEST, null, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  const topUp = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      topupAmount: 50,
    })
    data.putUtfString('data', params)
    const connector = isZoomRoom ? sfsConnector.current.sfs : sfsConnector.current.sfs2

    connector.send(new SFS2X.ExtensionRequest(CONSTANTS.TOPUP_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom))
  }
  const updatePlayerNotes = () => {
    const data = new SFS2X.SFSObject()
    const notes = {
      notes: { opponentUsername: 'user422', message: 'This asdasddas is player notes', color: null },
      type: 'fetch',
    }

    const params = JSON.stringify(notes)
    data.putUtfString('data', params)
    const connector = isZoomRoom ? sfsConnector.current.sfs : sfsConnector.current.sfs2

    connector.send(
      new SFS2X.ExtensionRequest(CONSTANTS.PLAYER_NOTES_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }
  return (
    <ScrollView nestedScrollEnabled={true}>
      <Button title={'Get Zoom lobby details'} onPress={getZoomDetails} />
      <Button title={'Chat Message'} onPress={chatMessage} />
      <Button title={'Leave Game'} onPress={leaveGame} />
      {/* <ScrollView style={{ height: 400, borderWidth: 1 }}> */}
      {/* {responseData.map((item, i) => ( */}
      {/*  <Text key={i}>{item}</Text> */}
      {/* ))} */}
      {/* </ScrollView> */}
      <ScrollView style={{ height: 400, borderWidth: 1 }}>
        {zoom.map((item, i) => (
          <TouchableOpacity
            onPress={() => onJoinRoom(item.roomName || item.configId, !!item.roomName, item.gameType === 'Zoom')}
            key={item.roomName || i}
            style={{ borderWidth: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text>
              {item.roomName || item.gameVarient}-{item.smallBlind} / {item.bigBlind} -{' '}
              {item.joinedUserCount || item.numOfUsers} {item.minSize}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={{ height: 400, borderWidth: 1, marginTop: 10 }}>
        {cashList.map((item, i) => (
          <TouchableOpacity
            onPress={() => onJoinRoom(item.roomName)}
            key={item.roomName || i}
            style={{ borderWidth: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text>
              {item.roomName} - {item.joinedUserCount}/{item.maxSize}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Button title={'Reserve Seat'} onPress={reserveSeat} />
      {showTakeSeat && <Button title="Take Seat" onPress={takeSeat} />}
      <TouchableOpacity onPress={sitOut}>
        <Text>Sitout</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={joinBackGame}>
        <Text>Join Back</Text>
      </TouchableOpacity>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        {userAction.map(({ actionId, action }) => (
          <TouchableOpacity
            key={action}
            style={{ borderWidth: 1, width: '20%' }}
            onPress={() => callUserAction(actionId)}
          >
            <Text>{action}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        {advanceAction.map(({ actionId, action }) => (
          <TouchableOpacity
            key={action}
            style={{ borderWidth: 1, width: '20%' }}
            onPress={() => callAdvanceAction(actionId)}
          >
            <Text>{action}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={updatePlayerNotes}>
        <Text>Player Notes</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={topUp}>
        <Text>TopUp</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handStrength}>
        <Text>Hand Strength</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handHistory}>
        <Text>HandHistory</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={userStats}>
        <Text>UserStats</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={quitTable}>
        <Text>QuitTable</Text>
      </TouchableOpacity>
    </ScrollView>
  )
})

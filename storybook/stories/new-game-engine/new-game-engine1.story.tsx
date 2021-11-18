import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { Text, ScrollView, TouchableOpacity, TextInput, View } from 'react-native'
import { SfsConnector } from '../../../app/services/connector-sfs'
import { storiesOf } from '@storybook/react-native'
import { Button } from '@components'
import * as CONSTANTS from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
import { CHATING_REQUEST } from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import { styles } from './new-game-engine.styles'
import { Device } from '@utils'
import { config } from '@config'

const ACTIONS_ID = {
  3: 'Check',
  4: 'Call',
  7: 'Fold',
}

const SFS_PORT = config.SFS_PORT

storiesOf('New Game Engine', module).add('New Game Engine', () => {
  const sfsConnector: any = useRef(null)
  const [zoom, setZoomList] = useState([])
  const [cashList, setCashList] = useState([])
  const [showTable, setShowTable] = useState(false)
  const [reservedSeat, setReservedSeat] = useState(null)
  const [seatInfo, setSeatInfo] = useState(null)
  const [userName, setUserName] = useState(null)

  // TABLE STATES
  const [showButtons, setShowButtons] = useState(false)
  const [showRaiseButtons, setShowRaiseButtons] = useState(false)
  const [buyInPopup, showBuyInPopup] = useState(!!reservedSeat)
  const [seatId, setSeatId] = useState(reservedSeat?.reserveTimer ? reservedSeat?.seatId : null)
  const [IsSeated, setIsSeated] = useState(null)
  const [checkUserTurn, setCheckUserTurn] = useState(null)
  const [raisedAmount, setRaisedAmount] = useState('')
  const [potValue, setPotValue] = useState(null)
  const [seats, setTotalSeats] = useState(1)
  const [advancePlayerAction, setAdvancePlayerAction] = useState(null)
  const [selectedAdvanceAction, setSelectedAdvanceAction] = useState(null)
  const [showQuitTable, setShowQuitTable] = useState(false)
  const [sitOutStatus, setSitOutStatus] = useState(false)
  const [joinBackStatus, setJoinBackStatus] = useState(false)
  const [statsAndHistory, setStatsAndHistory] = useState(false)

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
    const address = sfsConnector['currentServerAddress']
    console.log(evtParams, 'evtParamss story')
    if (evtParams.success) {
      if (!Device.isAndroid) {
        sfsConnector[address].loginRequest('user735', 'test123')
      } else {
        sfsConnector[address].loginRequest('user789', 'test123')
      }
      console.info('Connected to SmartFoxServer 2X!')
    } else {
      console.info('Connection failed. Is the server running at all?')
    }
  }

  function parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      console.info(eventName, parsedResult)
      // setRespData([...responseData, JSON.stringify(parsedResult, null, 2)])
      if (eventName === 'lobby.lobby_details') {
        const data = parsedResult.configData['1'] ? Object.values(parsedResult.configData['1']['1']) : []
        if (!zoom.length) {
          setZoomList([...parsedResult.mainLobbyZoomSharedData['11']['1'], ...data])
        }
      } else if (eventName === CONSTANTS.LOBBY_ROOM_DETAILS) {
        setCashList(parsedResult.roomList)
      } else if (eventName === 'reserveSeat') {
        setReservedSeat(parsedResult)
      } else if (eventName === 'seatInfo') {
        const response = parsedResult.seatResponseDataList
        const updatedResp = {}
        for (let i = 0; i < response.length; i++) {
          updatedResp[response[i].seatId] = response[i]
        }
        setSeatInfo(updatedResp)
      } else if (eventName === 'seat') {
        setIsSeated(parsedResult)
      } else if (eventName === 'lastUserTurnDetails') {
        setCheckUserTurn(parsedResult)
      } else if (eventName === 'potInfo') {
        setPotValue(parsedResult)
      } else if (eventName === 'advancePlayerAction') {
        setAdvancePlayerAction(parsedResult)
      } else if (eventName === 'quitTable') {
        setShowQuitTable(false)
      }
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
    }
  }
  function handleExtensionResponse(evtParams: any) {
    console.log('HanldeExistingResp', evtParams.cmd)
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
        console.info('lobby.request_dummy')
        break

      case CONSTANTS.LOBBY_DETAILS_REQUEST:
        parseResponse(CONSTANTS.LOBBY_DETAILS_REQUEST, evtParams.params)
        break

      case 'lobby.roomDetails':
        parseResponse('lobby.roomDetails', evtParams.params)
    }
  }

  const getZoomDetails = () => {
    sfsConnector[sfsConnector['currentServerAddress']].getLobbyDetails(11)
  }

  const chatMessage = () => {
    const address = sfsConnector['currentServerAddress']
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      message: 'test test',
    })
    data.putUtfString('data', params)
    sfsConnector[address].send(new SFS2X.ExtensionRequest(CHATING_REQUEST, data, sfsConnector[address].lastJoinedRoom))
  }

  const onLogin = (evtparams) => {
    console.log('on login sfs2', evtparams)
    setUserName(evtparams?.user?._name)
    sfsConnector[sfsConnector['currentServerAddress']].enableLagMonitor(true, 3)
  }
  const onPingPong = () => {
    sfsConnector[sfsConnector['currentServerAddress']].send(new SFS2X.ExtensionRequest('lobby.dummy', null))
    console.log('PING PONG SFS2')
  }

  const onLoginError = (err) => {
    console.log('Login Error', err)
  }
  const getAddress = (serverAddress) => {
    return serverAddress?.split(';')?.[0]?.split(':')?.[1]
  }

  const onConnection = (evtParams) => {
    const address = sfsConnector['currentServerAddress']

    if (evtParams.success) {
      const data = new SFS2X.SFSObject()
      let res = JSON.stringify({
        userName: 'user789',
        password: 'test123',
        sessionId: sfsConnector[SFS_PORT].sessionId,
        userId: 0,
      })
      if (!Device.isAndroid) {
        res = JSON.stringify({
          userName: 'user735',
          password: 'test123',
          sessionId: sfsConnector[SFS_PORT].sessionId,
          userId: 0,
        })
      }
      data.putUtfString('data', res)
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this)
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this)
      if (!Device.isAndroid) {
        sfsConnector[address].send(new SFS2X.LoginRequest('user735', 'test123', data))
      } else {
        sfsConnector[address].send(new SFS2X.LoginRequest('user789', 'test123', data))
      }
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
  const connectToOtherServer = (serverAddress) => {

    if (!sfsConnector[serverAddress]) {
      const port = serverAddress
      console.log("ON LOGIN SFS2", typeof serverAddress, sfsConnector)
      const config = {
        host: '3.7.76.141',
        port: +serverAddress,
        zone: 'PokerGame',
        // debug: true,
      }
      sfsConnector['currentServerAddress'] = serverAddress

      // Create SmartFox client instance
      sfsConnector[serverAddress] = new SFS2X.SmartFox(config)
      sfsConnector[serverAddress].addEventListener(SFS2X.SFSEvent.PING_PONG, onPingPong, this)
      console.log("sending connection request")

      // Add event listeners
      sfsConnector[serverAddress].addEventListener(SFS2X.SFSEvent.CONNECTION, onConnection, this)
      sfsConnector[serverAddress].addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, _onConnectionLost, this)
      sfsConnector[serverAddress].addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, handleExtensionResponse, this)

      // Connect to SFS2X
      sfsConnector[serverAddress].connect()
    }
  }

  const onRoomJoined = (evt) => {
    console.log('room joined successfulll')
    setShowTable(true)
  }

  const onRoomJoinError = (err) => {
    console.log('not joining', err)
  }

  const onJoinGame = (serverAddress, roomName, numOfSeats, joinRoom = true) => {
    const address = getAddress(serverAddress)
    if (seats !== numOfSeats) {
      setTotalSeats(numOfSeats)
    }
    connectToOtherServer(address)
    if (joinRoom) {
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
      sfsConnector[address].send(new SFS2X.JoinRoomRequest(roomName, null, -1, true))
      // sfsConnector.joinRoomRequest(roomName)
    } else {
      sfsConnector[SFS_PORT].getRoomDetails(roomName)
    }
  }

  const onJoinRoom = (roomName, joinRoom = true) => {
    const address = sfsConnector['currentServerAddress']

    if (joinRoom) {
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
      sfsConnector[address].addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
      sfsConnector[address].send(new SFS2X.JoinRoomRequest(roomName, null, -1, true))
      // sfsConnector.joinRoomRequest(roomName)
    } else {
      sfsConnector[SFS_PORT].getRoomDetails(roomName)
    }
  }

  const sfs2AllListeners = () => {
    const sfs = Object.keys(sfsConnector)
    for (let i = 0; i < sfs.length; i++) {
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.CONNECTION, onConnection, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, onConnectionLost, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.PING_PONG, onPingPong, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, handleExtensionResponse, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
      sfsConnector[sfs[i]].removeEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
      sfsConnector[sfs[i]].enableLagMonitor(false)
    }
  }
  useEffect(() => {
    sfsConnector[SFS_PORT] = new SfsConnector(SFS_PORT)
    sfsConnector[SFS_PORT].initSFS('user789', 'test123', getConnection, onConnectionLost, handleExtensionResponse)
    sfsConnector['currentServerAddress'] = SFS_PORT
    return () => {
      //   sfsConnector.removeAllListeners()
      sfs2AllListeners()
    }
  }, [])

  const leaveGame = () => {
    const address = sfsConnector['currentServerAddress']

    sfsConnector[address].leaveZoomGameRequest(sfsConnector[address].lastJoinedRoom)
  }

  const checkCurrentUser = (name) => {
    return name === userName
  }

  const TableRenderer = useCallback(() => {
    const [buyInAmount, setBuyInAmount] = useState(reservedSeat?.minBuyin?.toString() || '')
    const [initialTimerValue, setInitialTimerValue] = useState(null)
    // const [timer, setTimer] = useState(null)

    if (!showTable) {
      return null
    }

    // useEffect(() => {
    //   setTimer(initialTimerValue)
    // }, [initialTimerValue])

    // useEffect(() => {
    //   if (checkUserTurn?.turnTime && checkUserTurn?.turnTime !== initialTimerValue) {
    //     setInitialTimerValue(checkUserTurn?.turnTime)
    //   }
    // }, [checkUserTurn])

    // useEffect(() => {
    //   if (timer) {
    //     setTimeout(() => setTimer((v) => v - 1), 1000)
    //   }
    // }, [timer])

    useEffect(() => {
      if (checkCurrentUser(checkUserTurn?.whoseTurn) && selectedAdvanceAction) {
        callUserAction(selectedAdvanceAction)
      }
    }, [checkCurrentUser])

    const handleChangeBuyInAmount = (value) => {
      if (!isNaN(+value) && value <= reservedSeat?.maxBuyin) {
        setBuyInAmount(value)
      }
    }
    const handleBuyIn = () => {
      const address = sfsConnector['currentServerAddress']

      if (buyInAmount) {
        showBuyInPopup(false)
        setShowButtons(true)
        setShowQuitTable(true)
        setSitOutStatus(true)
        setStatsAndHistory(true)

        const data = new SFS2X.SFSObject()
        const params = JSON.stringify({
          seatId: seatId,
          buyinAmount: buyInAmount,
        })
        data.putUtfString('data', params)
        sfsConnector[address].send(
          new SFS2X.ExtensionRequest(CONSTANTS.TAKE_SEAT_REQUEST, data, sfsConnector[address].lastJoinedRoom),
        )
      }
    }
    const getValue = (value) => {
      return value && Array.isArray ? '[' + value.map((item) => item).join(',') + ']' : null
    }
    const renderButton = (title, cb, value?) => {
      return (
        <TouchableOpacity onPress={() => cb()}>
          <Text
            style={[
              styles.TableButton,
              {
                color: selectedAdvanceAction && ACTIONS_ID[selectedAdvanceAction] === title ? 'blue' : 'black',
                borderColor: selectedAdvanceAction && ACTIONS_ID[selectedAdvanceAction] === title ? 'blue' : 'black',
              },
            ]}
          >
            {title} {getValue(value)}
          </Text>
        </TouchableOpacity>
      )
    }
    const hideRaiseButtons = () => {
      setShowRaiseButtons(false)
      setShowButtons(true)
    }
    const handleRaisedValue = () => {
      if (raisedAmount && raisedAmount >= checkUserTurn?.userTurnOptions?.[5][0]) {
        // Handle Raise value
        callUserAction(5, potValue)
        setShowRaiseButtons(false)
        setShowButtons(true)
      }
    }
    const handleShowRaiseButtons = () => {
      setShowRaiseButtons(true)
      setShowButtons(false)
      setRaisedAmount(checkUserTurn?.userTurnOptions?.[5][0].toString())
    }
    const handleReserveSeat = (seatId) => {
      const address = sfsConnector['currentServerAddress']

      setSeatId(seatId)
      showBuyInPopup(true)
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        seatId,
        reserveAnySeat: false,
        reserve: true,
      })
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.RESERVE_SEAT_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const changeRaisedAmount = (value, upperValue) => {
      if (!value || value <= upperValue) {
        setRaisedAmount(value)
      }
    }
    const handlePotValue = (actionId, value) => {
      setShowRaiseButtons(false)
      callUserAction(actionId, value * potValue?.totalPotAmount)
    }
    const renderAddUserButton = (index) => {
      return (
        <View key={index}>
          {seatInfo?.[index] ? (
            <View style={styles.UserInfo}>
              <Text>{seatInfo[index].userName}</Text>
              <Text>{seatInfo[index].userChips}</Text>
            </View>
          ) : IsSeated ? (
            <View style={styles.EmptyButton}>
              <Text>empty</Text>
            </View>
          ) : (
            <TouchableOpacity onPress={() => handleReserveSeat(index)}>
              <View style={styles.AddUserButton}>
                <Text style={styles.AddButton}>+</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      )
    }
    const isEven = (seat) => {
      return seat % 2 === 0
    }
    const renderSeats = useMemo(() => {
      if (!seats) {
        return null
      }
      const totall = []
      const sittings = Math.floor(seats / 2) - (isEven(seats) ? 1 : 0)
      if (seats >= 1) {
        totall.push(renderAddUserButton(1))
      }
      for (let i = 1; i <= sittings * 2; i += 2) {
        totall.push(
          <View style={styles.Row}>
            {renderAddUserButton(i + 1)}
            {renderAddUserButton(i + 2)}
          </View>,
        )
      }
      if (seats >= 2 && isEven(seats)) {
        totall.push(renderAddUserButton(seats))
      }
      return totall
    }, [])

    const callUserAction = (id, potValue?) => {
      setSelectedAdvanceAction(null)

      const address = sfsConnector['currentServerAddress']
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        userAction: id,
        betAmout: id === 5 ? potValue || 0 : 0,
      })
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.USER_ACTION_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const handleAdvanceActions = (actionId) => {
      if (selectedAdvanceAction === actionId) {
        setSelectedAdvanceAction(null)
      } else {
        setSelectedAdvanceAction(actionId)
      }
    }
    const quitTable = () => {
      setShowQuitTable(false)
      setJoinBackStatus(false)
      const address = sfsConnector['currentServerAddress']
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({})
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.TABLE_QUIT_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const sitOut = () => {
      setSitOutStatus(false)
      setJoinBackStatus(true)
      const address = sfsConnector['currentServerAddress']
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        doSitOut: true,
        sitOutType: 2,
      })
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.SITOUT_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const joinBackGame = () => {
      setJoinBackStatus(false)
      setSitOutStatus(true)
      const address = sfsConnector['currentServerAddress']

      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        doSitOut: false,
        sitOutType: 2,
      })
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.JOIN_GAME_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const handHistory = () => {
      const address = sfsConnector['currentServerAddress']
      const data = new SFS2X.SFSObject()
      // data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.GAME_HAND_HISTORY, null, sfsConnector[address].lastJoinedRoom),
      )
    }
    const userStats = () => {
      const address = sfsConnector['currentServerAddress']

      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({})
      data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.USER_STATISTICS_REQUEST, data, sfsConnector[address].lastJoinedRoom),
      )
    }
    const handStrength = () => {
      const address = sfsConnector['currentServerAddress']
      const data = new SFS2X.SFSObject()
      // const params = JSON.stringify(null)
      // data.putUtfString('data', params)
      sfsConnector[address].send(
        new SFS2X.ExtensionRequest(CONSTANTS.HAND_STRENGTH_REQUEST, null, sfsConnector[address].lastJoinedRoom),
      )
    }

    return (
      <ScrollView style={styles.TableContainer}>
        {console.log("SFS", sfsConnector)}
        <>
          {/* {console.log('timer', timer)}
          {timer && checkCurrentUser(checkUserTurn?.whoseTurn) ? (
            <View style={styles.Timer}>
              <Text>{timer}</Text>
            </View>
          ) : null} */}
          <View style={styles.Left}>
            {showQuitTable && <View style={styles.CommonButton}>{renderButton('Quit', () => quitTable())}</View>}
            {sitOutStatus && <View style={styles.CommonButton}>{renderButton('Sitout', () => sitOut())}</View>}
            {joinBackStatus && (
              <View style={styles.CommonButton}>{renderButton('Join Back', () => joinBackGame())}</View>
            )}
          </View>
          {statsAndHistory && (
            <>
              <View style={styles.Left}>
                <View style={styles.CommonButton}>{renderButton('Hand History', () => handHistory())}</View>
                <View style={styles.CommonButton}>{renderButton('User Stats', () => userStats())}</View>
                <View style={styles.CommonButton}>{renderButton('Hand Strength', () => handStrength())}</View>
              </View>
              <View style={styles.Seperator}></View>
            </>
          )}

          {seats && <View style={styles.Center}>{renderSeats}</View>}

          {buyInPopup && reservedSeat?.reserveTimer ? (
            <View style={styles.Center}>
              <TextInput
                placeholder="Enter Buy-in amount"
                value={buyInAmount}
                onChangeText={handleChangeBuyInAmount}
                keyboardType="numeric"
                style={styles.BuyInInput}
              />
              <TouchableOpacity onPress={() => handleBuyIn()}>
                <Text style={styles.BuyInButton}>Buy-in</Text>
              </TouchableOpacity>
              <Text>(Max Buy-in Amount = {reservedSeat?.maxBuyin})</Text>
            </View>
          ) : null}
        </>

        {showRaiseButtons && checkCurrentUser(checkUserTurn?.whoseTurn) ? (
          <>
            <View style={styles.Flex}>
              <TextInput
                placeholder="Enter Amount"
                value={raisedAmount}
                onChangeText={(value) => changeRaisedAmount(value, checkUserTurn?.userTurnOptions?.[5][1])}
                maxLength={5}
                keyboardType="numeric"
                style={styles.RaisedAmountInput}
              />
              {renderButton('Raise', handleRaisedValue)}
              {renderButton('Cancel', hideRaiseButtons)}
            </View>

            <View style={styles.Flex}>
              {renderButton('1/2Pot', () => handlePotValue(5, 1 / 2))}
              {renderButton('3/4Pot', () => handlePotValue(5, 3 / 4))}
              {renderButton('Pot', () => handlePotValue(5, 1))}
            </View>
          </>
        ) : null}

        {showButtons && checkCurrentUser(checkUserTurn?.whoseTurn) ? (
          <View style={styles.Flex}>
            <>
              {checkUserTurn?.userTurnOptions?.hasOwnProperty(4) &&
                renderButton('Call', () => callUserAction(4), checkUserTurn?.userTurnOptions?.[4])}
              {renderButton('Fold', () => callUserAction(7))}
              {checkUserTurn?.userTurnOptions?.hasOwnProperty(3) && renderButton('Check', () => callUserAction(3))}
              {checkUserTurn?.userTurnOptions?.hasOwnProperty(5) &&
                renderButton('Raise', handleShowRaiseButtons, checkUserTurn?.userTurnOptions?.[5])}
            </>
          </View>
        ) : null}

        <View style={styles.Flex}>
          {advancePlayerAction?.userTurnOptions?.hasOwnProperty(3) && !checkCurrentUser(checkUserTurn?.whoseTurn)
            ? renderButton('Check', () => handleAdvanceActions(3))
            : null}
          {advancePlayerAction?.userTurnOptions && !checkCurrentUser(checkUserTurn?.whoseTurn)
            ? renderButton('Fold', () => handleAdvanceActions(7))
            : null}
          {advancePlayerAction?.userTurnOptions?.hasOwnProperty(4) && !checkCurrentUser(checkUserTurn?.whoseTurn)
            ? renderButton('Call', () => handleAdvanceActions(4))
            : null}
        </View>
      </ScrollView>
    )
  }, [
    showTable,
    raisedAmount,
    showButtons,
    showRaiseButtons,
    buyInPopup,
    seatId,
    IsSeated,
    checkUserTurn,
    potValue,
    reservedSeat,
    seatInfo,
    advancePlayerAction,
    selectedAdvanceAction,
    sitOutStatus,
    showQuitTable,
    joinBackStatus,
  ])

  return (
    <ScrollView nestedScrollEnabled={true}>
      <Button style={styles.HeaderButton} title={'Get Zoom lobby details'} onPress={getZoomDetails} />
      <Button style={styles.HeaderButton} title={'Chat Message'} onPress={chatMessage} />
      <Button style={styles.HeaderButton} title={'Leave Game'} onPress={leaveGame} />
      {/* <ScrollView style={{ height: 400, borderWidth: 1 }}> */}
      {/* {responseData.map((item, i) => ( */}
      {/*  <Text key={i}>{item}</Text> */}
      {/* ))} */}
      {/* </ScrollView> */}
      {zoom.length ? (
        <ScrollView style={styles.ZoomListContainer}>
          {zoom.map((item, i) => (
            <TouchableOpacity
              onPress={() => {
                onJoinRoom(item.roomName || item.configId, !!item.roomName)
              }}
              key={item.roomName || i}
              style={styles.Button}
            >
              <Text>
                {item.roomName || item.gameVarient}-{item.smallBlind} / {item.bigBlind} -{' '}
                {item.joinedUserCount || item.numOfUsers} {item.minSize}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : null}
      {cashList.length ? (
        <ScrollView style={styles.CashListContainer}>
          {cashList.map((item, i) => (
            <TouchableOpacity
              onPress={() => {
                onJoinGame(item.serverAddress, item.roomName, item.maxSize)
              }}
              key={item.roomName || i}
              style={styles.Button}
            >
              <Text>{item.roomName}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : null}

      <TableRenderer />
    </ScrollView>
  )
})

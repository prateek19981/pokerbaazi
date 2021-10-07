import React, { useEffect, useRef, useState } from 'react'
import { Text, ScrollView, TouchableOpacity, TextInput, View } from 'react-native'
import { SfsConnector } from '../../../app/services/connector-sfs'
import { storiesOf } from '@storybook/react-native'
import { Button } from '@components'
import * as CONSTANTS from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import * as SFS2X from 'sfs2x-api'
import { CHATING_REQUEST } from '../../../app/services/connector-sfs/methods/sfs-connector-methods'
import { styles } from './new-game-engine.styles'
import { Device } from '@utils'

storiesOf('New Game Engine', module).add('New Game Engine', () => {
  const sfsConnector = useRef(null)
  const [responseData, setRespData] = useState([])
  const [zoom, setZoomList] = useState([])
  const [cashList, setCashList] = useState([])
  const [showTable, setShowTable] = useState(false)
  const [reservedSeat, setReservedSeat] = useState(null)
  const [seatInfo, setSeatInfo] = useState(null)

  // TABLE STATES
  const [buyInAmount, setBuyInAmount] = useState(reservedSeat?.minBuyin?.toString() || '')
  const [raisedAmount, setRaisedAmount] = useState('')
  const [showButtons, setShowButtons] = useState(false)
  const [showRaiseButtons, setShowRaiseButtons] = useState(false)
  const [buyInPopup, showBuyInPopup] = useState(reservedSeat ? true : false)
  const [seatId, setSeatId] = useState(reservedSeat?.reserveTimer ? reservedSeat?.seatId : null)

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
      if (Device.isAndroid) {
        sfsConnector.current.loginRequest('user735', 'test123')
      } else {
        sfsConnector.current.loginRequest('user789', 'test123')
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
        setZoomList([...parsedResult.mainLobbyZoomSharedData['11']['1'], ...data])
      } else if (eventName === CONSTANTS.LOBBY_ROOM_DETAILS) {
        setCashList(parsedResult.roomList)
      } else if (eventName === 'reserveSeat') {
        setReservedSeat(parsedResult)
      } else if (eventName === 'seatInfo') {
        const response = parsedResult.seatResponseDataList
        let updatedResp = {}
        for (let i = 0; i < response.length; i++) {
          updatedResp[response[i].seatId] = response[i]
        }
        setSeatInfo(updatedResp)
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

      case CONSTANTS.STRADDE_REQUEST:
        parseResponse(CONSTANTS.STRADDLE, evtParams.params)
        break

      case CONSTANTS.JOIN_GAME_REQUEST:
        parseResponse(CONSTANTS.JOIN, evtParams.params)
        break

      case CONSTANTS.QUIT_TABLE_REQUEST:
        parseResponse(CONSTANTS.QUIT_TABLE, evtParams.params)
        break

      case CONSTANTS.LOBBY_REQUEST_STATUS:
        console.info('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        console.info('lobby.request_dummy')
        break

      case CONSTANTS.LOBBY_DETAILS:
        parseResponse(CONSTANTS.LOBBY_DETAILS, evtParams.params)
        break

      case 'lobby.roomDetails':
        parseResponse('lobby.roomDetails', evtParams.params)
    }
  }
  useEffect(() => {
    sfsConnector.current = new SfsConnector()
    sfsConnector.current.initSFS(getConnection, onConnectionLost, handleExtensionResponse)
    return () => {
      sfsConnector.current.removeAllListeners()
      sfsConnector.current.sfs2.removeAllListeners()
    }
  }, [])
  const getZoomDetails = () => {
    sfsConnector.current.getLobbyDetails(11)
  }

  const chatMessage = () => {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      message: 'test test',
    })
    data.putUtfString('data', params)
    sfsConnector.current.sfs2.send(
      new SFS2X.ExtensionRequest(CHATING_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
    )
  }

  const onLogin = (evtparams) => {
    console.log('on login sfs2', evtparams)
  }
  const onLoginError = (err) => {
    console.log('Login Error', err)
  }

  const onConnection = (evtParams) => {
    console.log(evtParams, 'evtParamss')
    if (evtParams.success) {
      const data = new SFS2X.SFSObject()
      let res = JSON.stringify({
        userName: 'user789',
        password: 'test123',
        sessionId: sfsConnector.current.sessionId,
        userId: 0,
      })
      if (Device.isAndroid) {
        res = JSON.stringify({
          userName: 'user735',
          password: 'test123',
          sessionId: sfsConnector.current.sessionId,
          userId: 0,
        })
      }
      data.putUtfString('data', res)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this)
      if (Device.isAndroid) {
        sfsConnector.current.sfs2.send(new SFS2X.LoginRequest('user735', 'test123', data))
      } else {
        sfsConnector.current.sfs2.send(new SFS2X.LoginRequest('user789', 'test123', data))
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
  const connectToOtherServer = () => {
    if (!sfsConnector.current.sfs2) {
      const config = {
        host: '3.7.76.141',
        port: 8081,
        zone: 'PokerGame',
        debug: true,
      }

      // Create SmartFox client instance
      sfsConnector.current.sfs2 = new SFS2X.SmartFox(config)

      // Add event listeners
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.CONNECTION, onConnection, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, _onConnectionLost, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, handleExtensionResponse, this)

      // Connect to SFS2X
      sfsConnector.current.sfs2.connect()
    }
  }

  const onRoomJoined = (evt) => {
    setShowTable(true)
  }

  const onRoomJoinError = () => {
    console.log('not joining')
  }

  const onJoinRoom = (roomName, joinRoom = true) => {
    connectToOtherServer()
    if (joinRoom) {
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, onRoomJoined, this)
      sfsConnector.current.sfs2.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, onRoomJoinError, this)
      sfsConnector.current.sfs2.send(new SFS2X.JoinRoomRequest(roomName))
      // sfsConnector.current.joinRoomRequest(roomName)
    } else {
      sfsConnector.current.getRoomDetails(roomName)
    }
  }

  const leaveGame = () => {
    sfsConnector.current.leaveZoomGameRequest(sfsConnector.current.sfs.lastJoinedRoom)
  }

  const TableRenderer = () => {
    if (!showTable) {
      return null
    }

    const handleChangeBuyInAmount = (value) => {
      if (!isNaN(+value) && value < reservedSeat.maxBuyin) {
        setBuyInAmount(value)
      }
    }
    const handleBuyIn = () => {
      if (buyInAmount) {
        showBuyInPopup(false)
        setShowButtons(true)

        const data = new SFS2X.SFSObject()
        const params = JSON.stringify({
          seatId: seatId,
          buyinAmount: buyInAmount,
        })
        data.putUtfString('data', params)
        sfsConnector.current.sfs2.send(
          new SFS2X.ExtensionRequest(CONSTANTS.TAKE_SEAT_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
        )
      }
    }
    const renderButton = (title, cb) => {
      return (
        <TouchableOpacity onPress={() => cb()}>
          <Text style={styles.TableButton}>{title}</Text>
        </TouchableOpacity>
      )
    }
    const hideRaiseButtons = () => {
      setShowRaiseButtons(true)
    }
    const handleRaisedValue = () => {
      // Handle Raise value
      setShowRaiseButtons(false)
      setShowButtons(true)
    }
    const handleShowRaiseButtons = () => {
      setShowRaiseButtons(true)
      setShowButtons(false)
    }
    const handleReserveSeat = (seatId) => {
      setSeatId(seatId)
      showBuyInPopup(true)
      const data = new SFS2X.SFSObject()
      const params = JSON.stringify({
        seatId,
        reserveAnySeat: false,
        reserve: true,
      })
      data.putUtfString('data', params)
      sfsConnector.current.sfs2.send(
        new SFS2X.ExtensionRequest(CONSTANTS.RESERVE_SEAT_REQUEST, data, sfsConnector.current.sfs2.lastJoinedRoom),
      )
    }
    const changeRaisedAmount = (value) => {
      if (value) {
        setRaisedAmount(value)
      }
    }

    const renderAddUserButton = (index) => {
      return (
        <TouchableOpacity onPress={() => handleReserveSeat(index)}>
          {seatInfo[index] ? (
            <View style={styles.UserInfo}>
              <Text>{seatInfo[index].userName}</Text>
              <Text>{seatInfo[index].userChips}</Text>
            </View>
          ) : (
            <View style={styles.AddUserButton}>
              <Text style={styles.AddButton}>+</Text>
            </View>
          )}
        </TouchableOpacity>
      )
    }
    const isEven = (seat) => {
      return seat % 2 === 0
    }
    const renderSeats = (totalSeats) => {
      if (!totalSeats) {
        return null
      }
      const seats = []
      let sittings = Math.floor(totalSeats / 2) - (isEven(totalSeats) ? 1 : 0)
      if (totalSeats >= 1) {
        seats.push(renderAddUserButton(1))
      }
      for (let i = 1; i <= sittings * 2; i += 2) {
        seats.push(
          <View style={styles.Row}>
            {renderAddUserButton(i + 1)}
            {renderAddUserButton(i + 2)}
          </View>,
        )
      }
      if (totalSeats >= 2 && isEven(totalSeats)) {
        seats.push(renderAddUserButton(totalSeats))
      }
      return seats
    }

    return (
      <ScrollView style={styles.TableContainer}>
        <>
          <View style={styles.Center}>{renderSeats(8)}</View>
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
              <Text>(Max Buy-in Amount = {reservedSeat.maxBuyin})</Text>
            </View>
          ) : null}
          {/* {takeSeat && (
            <View style={styles.Flex}>
              {renderButton('Post Blinds', handleTakeSeat)}
              {renderButton('Waiting For Blinds', handleTakeSeat)}
            </View>
          )} */}
        </>

        {showRaiseButtons && (
          <>
            <View style={styles.Flex}>
              <TextInput
                placeholder="Enter Amount"
                value={raisedAmount}
                onChangeText={changeRaisedAmount}
                maxLength={5}
                keyboardType="numeric"
                style={styles.RaisedAmountInput}
              />
              {renderButton('Raise', handleRaisedValue)}
              {renderButton('Cancel', hideRaiseButtons)}
            </View>

            <View style={styles.Flex}>
              {renderButton('1/2Pot', handleRaisedValue)}
              {renderButton('3/4Pot', handleRaisedValue)}
              {renderButton('Pot', handleRaisedValue)}
            </View>
          </>
        )}
        {showButtons && (
          <View style={styles.Flex}>
            {renderButton('Fold', () => null)}
            {renderButton('Check', () => null)}
            {renderButton('Raise', handleShowRaiseButtons)}
          </View>
        )}
      </ScrollView>
    )
  }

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
              onPress={() => onJoinRoom(item.roomName || item.configId, !!item.roomName)}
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
            <TouchableOpacity onPress={() => onJoinRoom(item.roomName)} key={item.roomName || i} style={styles.Button}>
              <Text>{item.roomName}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : null}

      <TableRenderer />
    </ScrollView>
  )
})

Game table lifecycle:

```
  - 01. Accepting tableId(s) as a parameter to PokerTableMain
  - 02. Create new PokerTableView model instances and add them to openTables
  - 03. Attach event listeneres to the connector instance
    - 04. Connect game table socket -> setConnected(true)
      - 05. Attach event listeneres to PokerTableView instance
        - 06. Send game table init request -> setInitialized(true)
          - 07. Create animation blocks -> setSpawnBlocks(true)
            - 08. Execute queued table events (captured after init and before dom ready, no sounds, no animation)
              - 09. Apply all event with sounds and animations in a loop
            - 10. Enable queueing of events
          - 11. Detach all animation blocks from the DOM (TBD)
        - 12. Send table quit request
      - 13. Detach event listeners from PokerTableView instance
    - 14. Disconnect game table socket
  - 15. Detach event listeneres from the connector instance
  - 16. Terminate/detach PokerTableView instance
```

## Event Data Collection
The following events exist for collecting viewer data to show in credits.

In your chat bot, add a web request for the following events, and replace the example tokens with your bots variable tokens.

Example tokens:
* $username - the name of the viewer in chat or that triggered the event
* $amount - the amount tied to the event, it could be bits, donos, sub gifts, sub, host, raid, etc
* $cardurl - the url of the streamloots card (or.... I mean whatever url you decide to send it right?)

**replace these example tokens with your bots real tokens**

## Historical Updates
Calls to add data, are also sent to historical updates automatically. So you don't have to worry about managing that.

example: platypusmuerte spends 100 bits, the app adds 100 bits to platypusmuerte for the current stream, and adds 100 bits to his historical count at same time.

### Bans
`http://localhost:(YOURPORT)/add/bans/$username/1`  

This is incremented by 1, so count can just be 1.













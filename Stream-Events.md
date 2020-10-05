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

### Bits
`http://localhost:(YOURPORT)/add/bits/$username/$amount`  

### Channel Points
`http://localhost:(YOURPORT)/add/channelpoints/$username/$amount`  

### Chatters
`http://localhost:(YOURPORT)/add/chatters/$username/1`  

This is incremented by 1, so count can just be 1.

### Donos
`http://localhost:(YOURPORT)/add/donos/$username/$amount`  

### Follows
`http://localhost:(YOURPORT)/add/follows/$username/1`  

This is incremented by 1, so count can just be 1.

### Gift Subs
`http://localhost:(YOURPORT)/add/giftsubs/$username/$amount`  

Send this for the user who gifted the subs, and a separate call for the person who is now subbed if desired.

### Hosts
`http://localhost:(YOURPORT)/add/hsots/$username/$amount`  

You can either send a value of 1 each time to track how many times this viewer has hosted you, or you can track how many viewers this user hosts you with each time. Up to you.

### Mods
`http://localhost:(YOURPORT)/add/mods/$username/1`  

This is incremented by 1, so count can just be 1.  

Depending on your bot, this will require some logic to determine if user is a mod. I use it so that the mods that helped out with the stream today show up in the credits.

### Patreons
`http://localhost:(YOURPORT)/add/patreons/$username/1`  

This is incremented by 1, so count can just be 1.

### Raids
`http://localhost:(YOURPORT)/add/raids/$username/$amount`  

You can either simply send a value of 1 each time, to track the number of times a viewer raids you, or you can decide to track the number of viewers this user raided you with.

### StreamLoots
`http://localhost:(YOURPORT)/add/streamloots/$username/1?card=$cardurl`  

This is incremented by 1, so count can just be 1. Depending on your bot it will be different in how you obtain the url for the card played.

StreamLoots cards have top 5 and 10 available for both historic and current stream.

### StreamLoots Purchases
`http://localhost:(YOURPORT)/add/streamlootspurchase/$username/$amount`  

### Subs
`http://localhost:(YOURPORT)/add/subs/$username/1`  

This is incremented by 1, so count can just be 1.

### VIPs
`http://localhost:(YOURPORT)/add/vips/$username/1`  

This is incremented by 1, so count can just be 1.

Depending on your bot, this will require some logic to determine if user is a VIP. I use it so that the VIP that were here today show up in the credits.



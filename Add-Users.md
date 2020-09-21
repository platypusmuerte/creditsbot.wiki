The following events can be used to add to the credits. When the event occurs, send a web request to the following URLs

Each time an add occurs, it is added to the current session, and the historical data as well.

### Bans
Banned a viewer
```
http://localhost:PORT/add/bans/USERNAME/1
```
### Bits
A viewer spent some bits
```
http://localhost:PORT/add/bits/USERNAME/AMOUNT
```
### Channel Points
A viewer spent some channel points
```
http://localhost:PORT/add/channelpoints/USERNAME/AMOUNT
```
### Chatter
A viewer chatted
```
http://localhost:PORT/add/chatters/USERNAME/1
```
### Dono
A viewer donated
```
http://localhost:PORT/add/donos/USERNAME/AMOUNT
```
### Follow
A viewer followed
```
http://localhost:PORT/add/follows/USERNAME/1
```
### Gifted Sub
A viewer gifted 1 or more subs
```
http://localhost:PORT/add/giftsubs/USERNAME/AMOUNT
```
### Hosted
A viewer hosted
```
http://localhost:PORT/add/hosts/USERNAME/1
```
### Moderator Spoke
A viewer who is a moderator spoke, so add them to the credits to show they were here and say thanks.
```
http://localhost:PORT/add/mods/USERNAME/1
```
### New Patron
Gained a new Patron
```
http://localhost:PORT/add/patreons/USERNAME/1
```
### Raid
A viewer raided you
```
http://localhost:PORT/add/raids/USERNAME/AMOUNT
```
### StreamLoots
A viewer played a StreamLoots card.
```
http://localhost:PORT/add/streamloots/USERNAME/1/?card=CARDURL

```
### Subscribed
A viewer subscribed
```
http://localhost:PORT/add/subs/USERNAME/1
```


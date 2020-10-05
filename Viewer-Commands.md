## User Data For Current Stream or Historical
Create a command in your chat bot, have it call `http://localhost:3022/:key/(username)` and it will respond with that users count for that database.

Example: !myBits -> `http://localhost:3022/bits/platypusmuerte`  
Example: !allMyBits -> `http://localhost:3022/hbits/platypusmuerte`

See [[Databases and Keys|Databases-And-Keys]] for a list of databse keys.

## Top 5
Create a command in your chat bot, and have it call a web request of `http://localhost:(YOURPORT)/top5/:key` and it will respond with a list of the top 5 viewers for the requested data.

Replace *:key* with the database you want to see the top 5 of. See [[Databases and Keys|Databases-And-Keys]] for a list of databse keys.

## Top 10
Create a command in your chat bot, and have it call a web request of `http://localhost:(YOURPORT)/top10/:key` and it will respond with a list of the top 10 viewers for the requested data.

Replace *:key* with the database you want to see the top 10 of. See [[Databases and Keys|Databases-And-Keys]] for a list of databse keys.
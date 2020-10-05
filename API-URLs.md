## The URL tokens
These endpoints expect data in the form of:
* :key -> database reference
* :user -> string, username
* :amount -> number, 0,1,42, 113, 1000000000, you get the idea
* :url -> URL, current only use case is for StreamLoots cards

## The URLs
* GET /add/:key/:user/:amount?card=*:url*
* GET /getall/:key
* GET /top5/:key
* GET /top10/:key
* GET /get/:key/:user
* GET /remove/:user
* GET /testdata/add
* GET /testdata/remove
* GET /ui/*
* GET /credits
* GET /uiget/:task
* POST /uiset/:task
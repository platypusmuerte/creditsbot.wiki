There are 2 ways to add and remove users for testing.
* Manually type the URLs in a browser
* Have the app generate 15 users worth of test data

## Manually Add Users
Simply type the URL into a web browser for adding or removing a viewers data, then load the credits URL and watch.

## Create Test Data
The app can generate 15 users with data for you to see all sections while desiging/editing your credits.
```
http://localhost:PORT/testdata/add
```
This will fill the app with random values for 15 users, including test StreamLoots cards. You can easily view the credits now, to see all sections while adjusting the CSS or HTML.

## Remove Test Data
The app can easily remove all test data by visiting the following URL
```
http://localhost:PORT/testdata/remove
```
## Default Port
The default port is 3022

The app allows for a few custom parameters via the command line.

### Change the port that the app listens on
This will change the port to 3011
```
./PlatysCreditsBot_x.x.x.exe -p 3011
./PlatysCreditsBot_x.x.x.exe --port 3011
```
### Prevent previous session from being wiped at startup
This will prevent wipe at startup
```
./PlatysCreditsBot_x.x.x.exe -d true
./PlatysCreditsBot_x.x.x.exe --dirty true
```

### Get the version
Returns the current app version
```
./PlatysCreditsBot_x.x.x.exe --version
```

### Get help
Shows the help context
```
./PlatysCreditsBot_x.x.x.exe --help
```
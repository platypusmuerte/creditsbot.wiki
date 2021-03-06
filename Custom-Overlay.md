**work in progress for future version**  
Custom Overlays are a blank canvas for you to do anything you can think of in an overlay for your stream.

The overlay uses the same path as the [[Twitter Alerts|Twitter-Alerts]] overlay. ( http://localhost:3022/overlay )

To send data to or trigger your overlay use the following path: `http://localhost:3022/customoverlay/{KEY}` with or without any desired query string params.

Your overlay can also send data back to the bot for later use.

The overlay has access to jQuery, jQueryUI, Material Icons, iconify, and howler libraries.

## How To Use  
Place a javascript file in /usercontent/customoverlayjs/ and it will be auto loaded when you make a call to it. See example file below.  

## How To Refresh Changes
You can have the overlay refresh its copy of your JS code by calling `http://localhost:3022/customoverlay/{KEY}?reinit=1`

## How To Fetch Data
You can retrieve data using the following URL: `http://localhost:3022/customoverlay/{KEY}?fetch=1&subkey=yourdatakey`  

## How To Remove Data
The data only exists per session, and is not stored between bot restarts.  

To remove data related to one of your custom keys use the following URL: `http://localhost:3022/customoverlay/{KEY}?remove=1&subkey=yourdatakey` or if you want to remove all the data for this custom overlay use `http://localhost:3022/customoverlay/{KEY}?remove=1`


**Example Custom Overlay File**  
Download this file [here](/platypusmuerte/creditsbot/wiki/assets/misc/example1.js)
```
/**
 * Adds a custom class to the overlay widget page
 * 		eventKey		The unique key for this class reference between the bot and the overlay + urls
 * 
 * To refresh the class after making code changes call overlaypath:port/customoverlay/{eventKey}?reinit=1 
 * 
 * 
 * 		
 */
var tmp = {
	eventKey: "example1",
	c: class {
		constructor(params) {
			this.eventKey = params.eventKey;
			this.eventType;
		}
		
		// Begin no-edit section

			/**
			 * Trigger browser refresh of this code
			 */
			reInit() {
				return new Promise((resolve, reject)=>{
					reInitCustomClass(this.eventKey);
					
					resolve();
				});
			}
		
			/**
			 * Process calls from bot through overlay script
			 */
			run(params) {
				this.eventType = params.event;
		
				return new Promise((resolve, reject)=>{
		
					if(params.query.reinit) {
						return this.reInit();
					} else {
						return this.processData(params);
					}			
				});
			}
	
			/**
			 * Send response back to bot via websocket
			 */
			sendResponse(data) {
				sendResponse({"callback": data, "type": this.eventType, "key": this.eventKey});
			}

		// end no-edit section
	
		/**
		 * Do your overlay things here
		 * 		params	object
		 * 				event: string
		 * 				key: string (reference to this class)
		 * 				query: object of query paramns passed in url ex: ?param1=string&param2=string
		 */
		processData(params) {
			console.log(params);
			return new Promise((resolve, reject)=>{
	
				this.sendResponse({dogs: "shepherd",fish: {test: "pass"}});
				
				resolve();
			});
		}
	}
};

customOverlayClasses[tmp.eventKey] = tmp.c;
```
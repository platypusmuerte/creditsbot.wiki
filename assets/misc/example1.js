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
		 * 		params		object
		 * 								event: string
		 * 								key: string (reference to this class)
		 * 								query: object of query paramns passed in url ex: ?param1=string&param2=string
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
## Settings  
**Enable or Disable**  
You can enable or disable this feature by checking the box labeled Enabled.

**Hashtag**  
Enter a hashtag you want to watch for. When someone uses this hashtag, Twitters API will let us know, and we will show the tweet in the overlay.

**Sound**  
This allows you to use a sound in the overlay for Twitter alerts. Place your sound file in the /usercontent directory, and enter its file name here. 

ex: tweets.mp3

**Volume**  
Adjust the volume of the sound using the slider.

## Template
**Seconds**  
The amount of time the alert stays on screen.  

**Animations**  
Set the entrance, visible, and exit animations as well as where on the screen it will be positioned.

Future versions will have more positioning options, but for now you can easily override any settings using the CSS.

**Template**  
The HTML of the alert. The token `{{{tweeter}}}` will be replaced with the Twitter account name of the user who used the hashtag you are watching for.

**CSS**  
Customize any CSS regarding the template here.
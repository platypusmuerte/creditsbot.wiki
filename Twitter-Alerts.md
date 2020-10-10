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

## API Keys
Enter your API keys and secrets in the fields. These keys are required in order to use the Twitter API. The next sections explains how to create a Twitter dev account. Its super easy.

# How To Get A Twitter Dev Account
The Twitter API requires a dev account in order to get API keys, that are used to query Twitter for data.

You need your own account, because Twitters latest restrictions make it such that if I create a set of tokens for everyone to use, we would exceed the limitations quickly. However, a single user would need to work hard to exceed 500,000 Twitter pulls a month, right?

**Step 1**  
Visit [Twitters Developer Portal](https://developer.twitter.com/en/apply-for-access) and click Apply for a developer account.

I know it might sound scary, but theres no coding tests, or nerd trivia requirements.

**Step 2**  
In the many options available to you, I suggest selecting ***Building tools for Twitter users*** and clicking next.

If you get a warning about *The phone number associated with this Twitter @username is not verified. You must add a valid phone number and verify it prior to applying for developer access.* There give you an option on the screen to do that now.

**Step 3**  
Fill out the form about country and naming your dev account etc. Easy right?

**Step 4**  
Fill out the information they ask about how and what your use case will be. Here is what I used to describe what I am doing with the access and data. Which, technically since you're using the bot I made, so are you. 8)

```
In your words
I plan to use Twitter data and its APIs to set a rule to watch for tweets containing a specified hashtag, or to watch for retweets of a specific tweet. I will not be storing, or saving any of the data collected from the stream, but simply use its real-time events to show a notification in an app of who retweeted, or that the hashtag was used.

Analyze Twitter data
Yes
I will analyze the Twitter data in order to determine who retweeted, followed, or mentioned a specific hashtag. I will not be saving data.


Tweet, Retweet or Like?
Yes
I will be using Tweet, Retweet, Like, Follow, and looking for a specific hashtag, but I will not be using any Direct Message functionality.


Show Tweets or Twitter information off Twitter
Yes
Display Tweets outside of Twitter
Show aggregate data about Twitter content
I plan to create a stream for a specific hashtag, and when it is retweeted or liked I will only show the username, and what they did (liked, retweeted, followed, commented - but not the comment). The data will not be stored, it will be shown as it happens, and then go away.


Providing Tweets or Twitter information to government entities
No
```

**Wrapping It Up**  
The rest of the process includes you verifying your account, via a simple email. Then you are ready.

Create your 1st Project App and create ***and store in safe memorable location** your fresh API keys.

There are a total of 5 keys. 2x API, 2x Access, and 1 Bearer token. Those are entered into the bot above.
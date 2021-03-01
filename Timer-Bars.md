The Timer Bars are an auto sorting and combining overlay group that allows you to create timers for all sorts of things. The best example of this would be [StreamLoots Cards](https://www.streamloots.com/platypusmuerte).

Each time an additional timer is added to the overlay, it will combine its time with any other timers of the same type (unique key). For example a timer with a key of 'nosprinting' for 300 seconds is played twice, the timer bar will show 600 seconds, or 10 minutes.

The overlay uses the same path as the [[Twitter Alerts|Twitter-Alerts]] overlay. ( http://localhost:3022/overlay )
## Settings  
**Timer Bars**  
To create a new Timer Bar:
* Enter the text you want shown on the bar
* Enter a unique key (this is used to trigger the timer bar in your bot)
* Enter a duration in seconds
* Choose colors for the timer bar

Then save the Timer Bar by clicking Submit.

**Custom CSS**  
You can fully customize the Timer Bars using the custom CSS section.
* Add custom fonts
* Change positions, sizes, padding, etc
* Inspect the overlay html for reference when overriding the CSS

For example to move the Timer Bars widget to the right side of the window add the following CSS:
  
```
#timerbars {
    position: absolute;
    right: 0px;
}
```  
## How To Trigger Timer Bars  
To trigger a timer bar simply add a web request call to your stream bot using the format below, where {{KEY}} is your unique key for the timer bar you created earlier:

```http://localhost:3022/trigger/timerbars/{{KEY}}```  

To remove or decriment a timer in the overlay (cancel a timer or reduce a timer by its base value) use the following URL  
  
```http://localhost:3022/remove/timerbars/{{KEY}}```  

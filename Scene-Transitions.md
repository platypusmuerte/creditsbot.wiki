This feature gives you a way to create HTML+CSS+JS driven scene transitions for your stream. It also adds a new URL to add as a websource.
* http://localhost:(PORT)/transitions
  * This URL shows the transitions
* http://localhost:(PORT)/transitions/:key
  * This URL is for triggering a transition. ":key" refers to your transition identifier, see below.

The transitions can make use of assets inside the /usercontent directory just like the other templates to.

## Examples
There are 3 examples to get you started.
* Bars
* Color Fade
* Curtains

## Settings
**Name**  
Just a way to reference your transition.

**Key**  
This is the key used to trigger your transition.

**Body, CSS, JS**  
These sections allow you to fully customize your transition. See some of the examples for ideas.

## Trigger A Transition
In order to make a transition run, just call the URL using its key, for example to trigger the Color Fade transition:  
```
http://localhost:3022/transitions/colorfade
```

I use my Stream Deck to trigger my transitions. By adding a multi event action:
* System: Website - http://localhost:3022/trigger/transition/platyicon
* Stream Deck Delay - 1150 ms
* OBS Studio - Scene change
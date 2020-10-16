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
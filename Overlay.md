The overlay can be viewed at
```
http://localhost:PORT/credits
```
It is assembled from templates, so can be edited to suit your needs easily.

Load this URL in a browser, or as a scene in your broadcast software.

## Templates
The templates will be generated when the app is 1st run. They are located in /templates. This directory contains all templates, even if they are unused.

If you delete 1 of these files, the app will re-create the file the next time it starts.

The **_credits.html** file file is where you should make and HTML edits to the credits. You can easily add or remove HTML from this as wanted.

The **_default.html** file is overwritten every time the app starts, to prevent overwriting your altered _credits.html file.

The **_credits.css** file holds all the default CSS for the credits.

The **_user.css** file is where you should make any edits/overrides to CSS so future updates don't overwrite your CSS.

## Tokens
These are all the available tokens to use in the HTML content
* {{{name}}}
  * Replaced with the viewers name
  * StreamLoots templates replace this with empty string
* {{{amount}}}
  * The count for the data point
* {{{total}}}
  * Historical totals of the data point
* {{{card}}}
  * Only used in StreamLoots template and is the URL for an image tag

## Scroll Speed
You can tweak the calculations done for scroll speed in /templates/_credits.html.

There is a variable to slightly adjust the scroll speed without touching the super scientific quantum calibration done by my mathematicians:
**SCROLL_SPEED_TWEAK**

## Looping Credits
Lets face it, some people like it to just play in a loop. Nothing wrong with that.

You can tweak that setting in /templates/_credits.html.

Set **REPLAY** to true.
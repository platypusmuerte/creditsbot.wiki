The overlay can be viewed at
```
http://localhost:PORT/credits
```
It is assembled from templates, so can be edited to suit your needs easily.

Load this URL in a browser, or as a scene in your broadcast software.

## Templates
The templates will be generated when the app is 1st run. They are located in /templates. This directory contains all templates, even if they are unused.

If you delete 1 of these files, the app will re-create the file the next time it starts.

**_user.html** and **_user.css**
These are your files. They will initially be created if they don't exist. After that, they are not altered by the app.

These are used to create the credits. The _user.css file is applied after the _default.css file, so you get all new updates, but your CSS customizations are untouched.

**_default.html** and **_default.css**
These are always created when the app starts, and overwrites them each time. They are always current will the latest HTML and CSS.

After an update, you can see the new content in the _default files, and decide if you want to add any changes to your _user files.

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
The overlay can be viewed at
```
http://localhost:PORT/credits
```
Its just HTML, CSS, and JS so feel free to customize it to suit your needs.

## Setup
The templates will be generated when the app is 1st run. They are located in /templates.

If you delete 1 of these files, the app will re-create the file the next time it starts.

**Not all template sections are required to show the credits, just the ones you want**

## Overlay
The overlay is build using the contents of the template files, when page loads.

The main 2 files are **_credits.html** and **_credits.css**

## Templates
There is a template file for each type of section, and its wrapper, as well as the main HTML template.

Each template uses tokens to replace with data when created.
* {{{name}}} - The viewers name
* {{{amount}}} - The amount related to the viewer data type
* {{{total}}} - The amount related to the viewer data type for all time (historical)

The StreamLoots template uses a token for the card URL
* {{{card}}}

For example the section that only shows the users name in a section titled Bits
* bits_name.html
* bits_name_wrapper.html

You can edit each template to suit your needs. The only requirement for a section to show up, is the name section
```
<div class"name">{{name}}</div>
```

## Credits Sections and How to Re-arrange Them
The credits, or final output, is made of groups of sections. You can alter the order of these sections to suit yourself.

A section that has no users when the credits are run, will be hidden/removed and not shown in the overlay.

A section is a set of divs. This is the follows section for example
```
    <!-- follows_name section -->
    <div id="section_follows_name" class="creditSection">
	<div class="sectionTitleWrapper">
		<div class="sectionTitle">Todays Follows</div>
	</div>
	<div class="followsWrapper">
		<div class="name">{{name}}</div>
        </div>
	<div class="dividerWrapper">
		<div class="divider"></div>
	</div>
    </div>
    <!-- end follows_name section -->
```

To change the order of your credits sections, just cut/paste an entire section in a different location in the HTML page.

## Scroll Speed
You can tweak the calculations done for scroll speed in /templates/_credits.html.

There is a variable to slightly adjust the scroll speed without touching the super scientific quantum calibration done by my mathematicians:
**SCROLL_SPEED_TWEAK**

## Looping Credits
Lets face it, some people like it to just play in a loop. Nothing wrong with that.

You can tweak that setting in /templates/_credits.html.

Set **REPLAY** to true.
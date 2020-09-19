The overlay can be viewed at
```
http://localhost:PORT/credits
```

## Setup
The templates will be generated when the app is 1st run. They are located in /templates.

If you delete 1 of these files, the app will re-create the file the next time it starts.

## Overlay
The overlay is build using the contents of the template files, when page loads.

The main 2 files are **_credits.html** and **_credits.css**

## Templates
There is a template file for each type of section, and its wrapper, as well as the main HTML template.

Each template uses tokens to replace with data when created.
* {{{name}}} - The viewers name
* {{{amount}}} - The amount related to the viewer data type
* {{{total}}} - The amount related to the viewer data type for all time (historical)

For example the section that only shows the users name in a section titled Bits
* bits_name.html
* bits_name_wrapper.html

## Credits Sections
The credits, or final output, is made of groups of sections. You can alter the order of these sections to suit yourself.
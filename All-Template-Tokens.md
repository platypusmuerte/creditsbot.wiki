## General Tokens
***{{{contentTitle}}}***  
This token is replaced at run time, with the title text of the section it is in.  

***{{{contentDivider}}}***  
This token is replaced at run time with the contents of the "contentDivider" template.  

## Data Driven Section Tokens  
***{{{/section/_name}}}***  
These tokens are replaced with the rolled up HTML of each sections wrapper and inner templates.  
For a section, each view name is wrapped with the inner template, and that entire group is wrapped with the wrapper template, then this full list of viewer info is placed inside the token above.  

***{{group}}***  
This token, as explained above is replaced with the collection of viewers for its section.  

**{{name}}**  
This token is the viewers name  

**{{amount}}**  
This token replaces the amount for the focus of the data  

**{{total}}**  
This token replaces the total value, for historical templates.

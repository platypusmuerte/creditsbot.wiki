Want to alternate an image on even/odd titles? Here's how. Remember, any files you place inside the /usercontent folder are available to your credits as "/usercontent/yourfile.ext"

## Main Template Customizations
Go to *Template -> Page* and add a script section just above the closing &lt;head&gt; tag:
```
<script>
/* add div inside titles so I can put icons in them */
$(document).ready(() => {
	$(".sectionTitle:even").append(
		$("<div>",{"class":"platyIconTitlesLeft"})
	);

	$(".sectionTitle:odd").append(
		$("<div>",{"class":"platyIconTitlesRight"})
	);
});
</script>
```

## Adding The CSS
Head over to *Template -> Custom CSS* and add the following CSS:
```
.platyIconTitlesLeft, .platyIconTitlesRight {
	display: block;
	float: left;
	width: 100px;
	height: 70px;
}
.platyIconTitlesLeft {
	float: left;
	background: url(/usercontent/platypus_body_1.png) no-repeat;	
	background-size: cover;
}
.platyIconTitlesRight {
	float: right;
	background: url(/usercontent/platypus_body_1a.png) no-repeat;	
	background-size: cover;
}
```

## Results
![](https://cdn.discordapp.com/attachments/762503774744608820/762731891651641354/unknown.png)
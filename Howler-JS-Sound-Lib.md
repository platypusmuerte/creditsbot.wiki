The [Howler JS Sound library](https://howlerjs.com/) is included and ready to use in Twitter and Transitions overlays. If you want to use it in the credits, you can include it yourself, using the Template -> Includes page.

## Example Use
As with the other overlays, the /usercontent directory is available for storing local assets.

This is an example of how to play a sound using Howler, in the JS tab of a transition.

```
$(document).ready(() => {
    let sound = new Howl({
	src: ["/usercontent/transformers_bling.mp3"],
	autoplay: true,
	loop: false,
	volume: .5
    });
});
```
---
layout: main.html 
title: All Styles
---

<i class='nf nf-fa-check'></i>
<i class='nf nf-fa-xmark'></i>

# This is the top level header
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

Here is some miscellaneous text that can be formed into a paragraph.

Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. 

How about some [inline links](https://eel-slap.net)? Or some `inline code`? Also probably need some **bold** and some *italicized* text for my testing purposes. ***Bold and italic?*** ~~Strikethrough~~? Or maybe a footnote?[^1] That breaks 11ty sometimes if the proper stuff isn't set up!

[^1]: Here's some text in a footnote, it might even be possible to add [links](https://eelslap.com) to the footnote if we try hard enough. 

```css
/* Probably need a proper code block as well, no? */

main {
    background-color: #FF0000; 
    color: #00FF00;
} /* yikes! */
```

```diff
- const old = "remove this line";
+ const updated = "add this line";
  const unchanged = "this stays";
```

Definitely need to do a little test with a proper table: [^2]

[^2]: And other footnote

| Things I like | Things I don't like |
| --------------| --------------------| 
| writing CSS   | Everyting else      |

And a larger table that will break on mobile displays: 

| permissions | # of links | file owner group | size | date of modification | Name      |
| ----------- | ---------- | ---------------- | ---- | -------------------- | --------- |
| drwxr-xr-x  | 2          | makc makc        | 3    | Sep  3 19:00         | Desktop   |
| drwxr-xr-x  | 13         | makc makc        | 14   | Sep  6 17:49         | Documents | 
| drwxr-xr-x  | 4          | makc makc        | 5    | Sep  6 21:22         | Downloads |

Oh, this isn't a markdown specific thing, but definitely going to want some buttons to play with: 

<a href='#'> 
    <button>CLICK ME RIGHT NOW!</button> 
</a>

Also need to make sure I have a line break: 

---

## Rounding Things Off

Gonna need some lists: 

* Unordered is my favorite
    * List item 1
        * Nested 1 
            * Nested 2 (A bit extreme tbh)
    * List item 2
        * Nested element like a code block: 
        ```bash
        sudo pacman -Syu
        # Pretty dummb, but I do it alot
        ```
    * List item 3

1. Gotta have some ordered lists as well. 
    1. Numbered nested children. 
2. With numbered children.
    * As well as unordered nested children? 
        * Is saying nested children redundant? 
3. Yes. Yes it is.


### And Finally: 
Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. Here it is formed into a paragraph. 

> "The good ol'fashioned blockquote. Just imagine that this was a much longer an more philosophically relevant quote, something nice and Platonist. I don't know, just really need to see how a pretty long quote would look, as I might want to use Teddy Roosevelt's quote about the man in the arena being the one who-- I'll just use that quote: "It is not the critic who counts; not the man who points out how the strong man stumbles, or where the doer of deeds could have done them better. The credit belongs to the man who is actually in the arena, whose face is marred by dust and sweat and blood; who strives valiantly; who errs, who comes short again and again, because there is no effort without error and shortcoming; but who does actually strive to do the deeds; who knows great enthusiasms, the great devotions; who spends himself in a worthy cause; who at the best knows in the end the triumph of high achievement, and who at the worst, if he fails, at least fails while daring greatly, so that his place shall never be with those cold and timid souls who neither know victory nor defeat.""
<p class="attr">Probably gonna need a custom attribution class?</p>

> "Also a short quote with no source for the hell of it."
<p class="attr">
A person<br>
A book
</p>

#### One more thing: 
**Some pictures!**

<img src="essays/img/2026-06-14-A.jpg" class="full" alt="a picture">
<p class='caption'>A full sized image</p>
<img src="essays/img/2025-12-31-A.jpg" class="thirds" alt="a picture">
<p class='caption'>Roughtly two thirds-sized image, how about a <a href="#">link</a>.</p>
<img src="essays/img/2025-09-24-A.png" class="half" alt="a picture">
<p class='caption'>A half sized image</p>

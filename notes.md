#### Bugs / Issues to fix:
[x] The time on the history section should show on single line. CSS Fix.
[x] When the history section is open, on click of spotlight, the history section should close. It's not working.
[x] Edit shortcut:
    - The modal should be the size of same to the settings modal.
    - When the globe icon is clicked, the title should be updated, as of now the favicon is only getting updated.
    - All popular icons should have a light(white) background.
    - All icon in this modal should have an icon size of 160px (something).
    - User should have the option to upload a custom icon / png / svg / gif / image of their own.
    - If the url domain matches with the default list of URLs then the existing icon should be pre selected.
    - On the place of thumbnail icon as of now, there should be preview section which should exactly show how a thumbnail will look after added. It should take the current size of the thumbnail.
    - [] The name fetch is not working yet, let's check it later - non blocker.
[] Unsplash background is not working. Fix it. Blocker.
[x] The CSS patterns in the backgrounds is not correct, fix it.
[] If user misses "import bookmark" option in the beginning, then he should still have the option to import bookmarks via the settings modal.


#### Features to build:
- Few small things: (not issues, good to have)
    - Provide option to hide "date and time" on top right.
    - Provide option to hide "History" section.
    - Add quotes API on bottom left of the screen and also add option to hide it in the settings.
    - Provide feedback link at the bottom right section.
- Tabs section:
    - Create a new feature for tabs section.
    - If more than one tab is open, then all tabs should be displayed as a flex list of tabs.
    - When user clicks on any tab, then it should switch to that tab and should not open the same tab url again.
    - With the keyboard controls: "left, right, top and bottom keys", user should be able to move in between the tab items in the list.
    - User can create a groups and move the open tabs in to the groups. When this happens, then the respective changes should also happen (TABS api call).
- Welcome text:
    - Currently it always says "What's on your mind?".
    - The text should adapt the theme, currently it's always white.
    - On each load, it should randomly change from a list.
    - build this list:
    ```
        [
            "What are we working on today?",
            "What's the plan?",
            "What would you like to do?",
            "What would you like to figure out?",
            "What are you thinking about?",
            "What would you like to explore?",
            "What's next?",
            "Where should we start?",
            "What's the challenge today?",
            "What brings you here today?",
            "What would you like to accomplish?",
            "What are we tackling today?",
            "Ready when you are.",
            "What's on your agenda?",
            "What's the focus today?",
            "What can I do for you?",
            "What's on the list today?",
            "What are we diving into?",
            "What are you curious about?",
            "What would you like to create?",
            "Need a hand with something?",
            "What's the first thing on your mind?",
            "Where would you like to begin?",
            "What can we solve together?",
            "What's the goal today?",
            "What's on your mind?",
            "What’s on the agenda today?"
        ]
    ```

[] Quotes:
- Generate quotes.json file with this below prompt on google gemini.
```
- Generate an json file with 360 quotes.
- Each quote should be unique.
- Each quote should follow this below structure:
```
{
 id: 345,
 quote: "Stay hungry, stay foolish",
 author: "Steve Jobs",
 category: "startup",
 tags: ["success", "inovation"],
}
```
- Out of 360, split it such that each 30 quotes should be of same category. Ex: 30 motivational quotes, 30 confidence related quotes, 30 self improvement related quotes, 30 startup related quotes etc.
```
- Here is the below prompt for claude on vscode:

### Implement quotes:

- The goal is to add quote on the bottom left of the extension.

#### Rules:
- Create a new quote component and place this component at the bottom left of the page.
- Use the `/public/data/quotes.json` to fetch each quote.
- The color of the quote text should be white in light mode and black in dark mode.
- A quote should contain the "quote" - "author".
- There should two icons, "copy", "share" & "refresh"
    - on click of copy, the quote with author name should be copied to the clipboard.
    - on click of share, the SHARE API should be called. Note that firefox doesn't support SHARE API yet, so hide this button on firefox.
    - on click of refresh, the user should be able to view a new quote.
- The quote should change for each day, meaning same quote should remain for the entire day.
- Provide option to "hide quotes" toggle on the settings modal, by default it should be set to false.
- Add an option in the "Settings -> General" such that the user can choose the frequency of the quotes.
- The frequency select could be on of "every new tab", "daily", "weekly", "monthly".
- The default option is "daily".


##### Ideas:
- Add emojis as a thumbnail icons.
- Add drag and drop support for thumbnails
- Add reposition option, user can change the drag order also.

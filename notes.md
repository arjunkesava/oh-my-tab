#### Bugs / Issues to fix:
[] The time on the history section should show on single line. CSS Fix
[] When the history section is open, on click of spotlight, the history section should close. It's not working.

[] Edit shortcut:
    - The modal should be the size of same to the settings modal.
    - When the globe icon is clicked, the title should be updated, as of now the favicon is only getting updated.
    - All popular icons should have a light(white) background.
    - All icon in this modal should have an icon size of 160px (something).
    - User should have the option to upload a custom icon / png / svg / gif / image of their own.
    - If the url domain matches with the default list of URLs then the existing icon should be pre selected.
    - On the place of thumbnail icon as of now, there should be preview section which should exactly show how a thumbnail will look after added. It should take the current size of the thumbnail.

[] Unsplash background is not working. Fix it. Blocker.
[] The CSS patterns in the backgrounds is not correct, fix it.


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
-  
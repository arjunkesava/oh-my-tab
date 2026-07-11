I'm looking for a complete customization of the entire extension.
The goal is to add provision to hide all features on this extension.

In the general section of the settings modal, add these new settings.
- Import Bookmarks:
    - Provide "import bookmarks" button and when user press show a warning dialog.
    - In that warning, ask the user to add bookmarks to the existing shortcuts or replace them or cancel.
    - Based on their requirement perform the action.
- Export bookmarks:
    - Provide a button to export all shortcuts into the browser bookmarks.
    - Inform the user with a tooltip that, the browser bookmarks and this tab shortcuts will be synced if this button was clicked.
    - Provide a warning dialog, to confirm the user decision.
- History section
    - Add "hide history section" toggle, and when its true user should not access the complete history section on the right side.
    - By default this toggle should be set to false.
- GreetingHeadline
    - Add "hide greetings" toggle, and when its true user should not view the GreetingHeadline component.
    - By default this toggle should be set to false.
- Date and time:
    - Add "hide date and time" toggle, and when its true user should not view the HeaderDateTime component.
    - By default this toggle should be set to false.

Move the Features section of the settings and place it inside the General tab.

- In the features sub section, add "hide groups" toggle, and when its true user should not be able to create groups.
- By default this toggle should be set to false.

- Move the existing "default ai agent" into the "AI agent bar" toggle.
- When the "AI agent bar" toggle is true, only then this option should be visible.
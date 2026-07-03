### The goal is to build a chrome extension which gets displayed when users opens a new tab.

#### Tech Stack:
- React JS
- Typescript
- Yarn
- shadcn/ui
- zustand

#### Existing files:
- `index.html` acts as entry point for the chrome extension
- `manifest.json` provides the information which is used by chrome extension.

#### Process to follow:
- Install all required packages from npmjs.com
- Point the entry file of the project to index.html.
- Chrome extensions consider index.html file as the entrypoint.

#### Features:
- Search Bar:
    - There should be a search bar in the middle of the web page.
    - After user input entry, when press of enter or submit click, the choosen search engine should open with the user entered input.
    - By default, the search bar should use "Google" as the search engine.
    - User can change the search engine to one of "Bing", "Duck Duck Go", "Yahoo" & "Brave Search" in a select dropdown.
    - User can change the search engine in the settings modal.
- AI Agent:
    - Similar to search bar, the user should have a text area, to enter user input prompt and by pressing enter or submit, the extension should open the selected ai agent with the user entered prompt.
    - By default, the AI agent should be "chatgpt".
    - User can change the AI agent to one of "Gemini", "Claude" and other popular ai agents in a select dropdown.
    - The user can change the agent in the settings modal.
- Thumbnails:
    - When this extension is installed by the user for the firstime, user should view all popular websites.
    - The websites list is namely: Gmail, Youtube, Instagram, Whatsapp Web, Slack, Netflix, Hotstar, Hulu, Outlook, Github and other similar websites.
    - The layout of these icons should follow a flexbox grid pattern.
    - The number of thumbnails on each row, the size of each thumbnail and the space between each thumbnail should be configurable by the users in the settings modal.
    - At the end of thumbnails list, user should view a "+" icon, to add new url.
- Custom Thumbnails:
    - When user clicks on "+" icon, then a new modal should appear with the fields "URL" & "Thumbnail"
    - When user enters a url, ex: `github.com/arjunkesava`, then the extension should fetch the url favicon with a loading spinner and after a successfull fetch, it should display the favicon as a thumbnail icon.
    - If the the fetch fails, then the extension should handle with a default generic fallback thumbnail icon.
    - In the modal, user should have an option to select a thumbnail from the list of existing most popular website icons.
- Settings:
    - There should be a settings gear icon on the top right corner of the extension.
    - On click, it should open a modal with options to customize the complete extension.
    - All settings mentioned above should be displayed here.
    - The settings should also provide the background options.
        - The user can upload a background and it should options to "Scale to fit", "Scale to fill" & "Scale to stretch".
        - There should be a few standard backgrounds which should be available by default.
        - User should have an option to pick random background, what it will does is that whenever a new tab gets opened, a new background should be displayed.
        - Provide the unsplash site option so that user can pick a background from unsplash website.
    - All features should have the option to add/remove in the settings modal.
    - The settings in the extension should be completelty customizable and responsive on mobile.

#### General guidelines:
- Follow strict coding standards.
- Don't write English text directly, use keys for the future scope of i18n in to the languages.
- The entire extension should be full responsive, it should work on tablet & mobile devices.
- Use localStorage for all storage related needs, don't write any backend api calls.
- The strict rule is that this extension should not transmit any user related data to any of the servers.
- Create small components, modularize the entire project.
- Use zustand to manage the state of the entire project.
- There should be a `src` directory on the root and inside of that, there should be "features", "utilities".
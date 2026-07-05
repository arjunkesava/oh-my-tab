### Build spotlight component

The goal is to build a spotlight component which is highly inspired from macOS spotlight search.

#### Guidelines to follow:
- The main purpose of this component is to let user type input and based on the input, few dropdown options will be displayed and user can select an option from the dropdown and perform the action.
- This should look similar to the search bar component which already exists.
- The user input can be categorized in to two parts, the first word of the input will act like a command, the rest of the input will be like a query.
- Ex: "az nike shoes", `az` will be the command and `nike shoes` will be the query.
- Here are the list of the commands:

| Command | Query | Action |
| :--- | :---------: | :---------: |
| gh | facebook react | search "facebook react" in github.com |
| yt | latest movies | search "latest movies" in youtube.com |
| mp | bengaluru | search "bengaluru" in google.com/maps |
| az | samsung 27 inch monitor | search "samsung 27 inch monitor" in amazon.in / amazon.com (based on user location) |
| bg | bengaluru | search "bengaluru" in bing.com |
| go | tomato vs potato | search "tomato vs potato" in google.com |
| chatgpt | How can make my life better | search "How can make my life better" in chatgpt.com |
| googem | How can make my life better | search "How can make my life better" with gemini.google.com |
| claude | How can make my life better | search "How can make my life better" in claude.com |
| grok | How can make my life better | search "How can make my life better" in grok.com |
| perplexity | How can make my life better | search "How can make my life better" in perplexity.ai |
| calc | 2 * 5 | calculate the expression and provide the result right away |
| cur | 456 AED to INR | convert the given input into currency from the given format to expected format based on today's currency value on market right away |

- The fallback for the input is google.com, if user enters anything other than the above commands list, then take that input to google.com query.
- After user enters an input, then display all options and user should be able to navigate through the list of options with up and down keys on keyboard.
- When user press "Enter" on the keyboard, then the action should happen, based on the option.
- Create a command key `Ctrl + K` to focus this spotlight.
- When user press `Cmd + K` on mac / `Ctrl + K` on windows, then this spotlight should focus and the entire tab should go to an 50% opacity mode, its like a lights off mode. When user press `Esc` key or user press elsewhere, then everything should be normal, the dropdown should be closed.
- Create multiple small components.
- Make sure the component is fully accessible with keyboard navigation and mouse clicks as well.
- Strictly follow the WCAG guidelines and make sure the color contrast matches well.
- Ask any clarifiing questions, don't assume anything.
import Markdown from 'react-markdown'

export default function ClaudeRecipe(props) {

  return (
    // aria-live='polite' so that when react conditionally renders it to the page for the first time
    // it will be announced and read through the assistant technologies
    <section className='suggested-recipe-container' aria-live='polite'>
      <h2>Chef Claude Recommends:</h2>
      <Markdown>{props.recipe}</Markdown>
    </section>
  );
}

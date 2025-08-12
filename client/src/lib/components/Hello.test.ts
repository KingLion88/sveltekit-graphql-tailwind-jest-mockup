import { render } from '@testing-library/svelte';
import Hello from './Hello.svelte';

test('renders greeting', () => {
  const { getByText } = render(Hello, { props: { name: 'World' } });
  expect(getByText('Hello World!')).toBeInTheDocument();
});

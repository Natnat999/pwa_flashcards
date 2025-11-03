import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('uuid', () => {
  let mockId = 0;
  return {
    v4: () => {
      mockId++;
      return `mock-id-${mockId}`;
    },
  };
});

test('renders flashcard app with sample flashcards', () => {
  render(<App />);
  const questionElement = screen.getByText(/What is the capital of France?/i);
  expect(questionElement).toBeInTheDocument();
});

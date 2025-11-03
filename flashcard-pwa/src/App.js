import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import FlashcardList from './FlashcardList';
import FlashcardForm from './FlashcardForm';
import { Container, Typography } from '@mui/material';

const SAMPLE_FLASHCARDS = [
  {
    id: uuidv4(),
    question: 'What is the capital of France?',
    answer: 'Paris',
  },
  {
    id: uuidv4(),
    question: 'What is 2 + 2?',
    answer: '4',
  },
];

function App() {
  const [flashcards, setFlashcards] = useState(SAMPLE_FLASHCARDS);

  const addFlashcard = (flashcard) => {
    setFlashcards([...flashcards, { ...flashcard, id: uuidv4() }]);
  };

  return (
    <Container>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Flashcard App
      </Typography>
      <FlashcardForm addFlashcard={addFlashcard} />
      <FlashcardList flashcards={flashcards} />
    </Container>
  );
}

export default App;

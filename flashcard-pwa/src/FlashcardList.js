import React from 'react';
import Flashcard from './Flashcard';
import Grid from '@mui/material/Grid';

const FlashcardList = ({ flashcards }) => {
  return (
    <Grid container spacing={2}>
      {flashcards.map(flashcard => (
        <Grid item xs={12} sm={6} md={4} key={flashcard.id}>
          <Flashcard flashcard={flashcard} />
        </Grid>
      ))}
    </Grid>
  );
};

export default FlashcardList;

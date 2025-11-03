import React, { useState } from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import './Flashcard.css';

const Flashcard = ({ flashcard }) => {
  const [flip, setFlip] = useState(false);

  return (
    <div
      className={`card ${flip ? 'flip' : ''}`}
      onClick={() => setFlip(!flip)}
    >
      <div className="front">
        <Card>
          <CardContent>
            <Typography variant="h5" component="div">
              {flashcard.question}
            </Typography>
          </CardContent>
        </Card>
      </div>
      <div className="back">
        <Card>
          <CardContent>
            <Typography variant="h5" component="div">
              {flashcard.answer}
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Flashcard;

import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import FacebookEmojiCounter from './Facebookemoji';
import ToggleMode from './ToggleModeComponent';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.Fragment>
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="happy" />

    <ToggleMode />
  </React.Fragment>
);

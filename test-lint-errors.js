import { useState } from 'react';

export function TestComponent({ show }) {
  if(show){
    useState(0);
  }
  return null;
}

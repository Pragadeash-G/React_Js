import React, { useEffect, useState } from "react";

function State() {
  const [open, setOpen] = useState(1);

  function clicabale() {
    setOpen(open + 1);
  }
  function decreasiable() {
    setOpen(open - 1);
  }

  return (
    <>
      <h1>{open}</h1>
      <p>{open}</p>
      <button onClick={clicabale}>Open</button>
      <button onClick={decreasiable}>Decrease</button>
    </>
  );
}

export default State;

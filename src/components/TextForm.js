import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState("Enter text here");

  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
  };

  const handleClearClick = () => {
    setText("");
  };

  const handleReverseClick = () => {
    setText(text.split(" ").reverse().join(" "));
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>

      <h1>{props.heading}</h1>

      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          rows="10"
          style={{
            backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
            color: props.mode === 'dark' ? 'white' : 'black'
          }}
        ></textarea>
      </div>

      <div className="container max-9">
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>
          Convert into Uppercase
        </button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick}>
          Convert into lowercase
        </button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>
          Clear Text
        </button>
        <button className="btn btn-primary mx-2" onClick={handleReverseClick}>
          Reverse
        </button>
      </div>

      <div className="container my-2">
        <h2>Summary</h2>
        <p>{text.length} characters and {text.split(" ").length} words</p>
        <p>{0.008 * text.split(" ").length} minutes will take to read</p>

        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>

    </div>
  );
}

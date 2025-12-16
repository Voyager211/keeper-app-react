//5. Create a Note.jsx component to show a <div> element with a
//<h1> for a title and a <p> for the content.

import React from "react";

function Note() {
    return (
        <div className="note">
            <h1>Fahad's first React App</h1>
            <p>This React App was made by Fahad</p>
        </div>
    );
}

export default Note;
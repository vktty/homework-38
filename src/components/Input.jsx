import { React, useState } from "react";

export default function Input() {
    const [text, setText] = useState('')
    const typeInText = (e) => {
        return setText(e.target.value)
    }
    return (
        <>
            <p>Your message is '{text}'</p>
            <input text={text} type='text' placeholder='Enter your message' onChange={typeInText}></input>
        </>
    )
}
import { React, useState } from "react";

export default function Button() {
    const [count, setCount] = useState(0);
    const handleClick = () => {
        return setCount(count + 1)
    }
    return (
        <>
            <button count={count} type="submit" onClick={handleClick}>
                Submit
            </button>
            <p>You`ve submitted {count} times </p>
        </>
    )
}
import { React, useState, useEffect } from 'react'

function AddWindow({ setIsAddWindowShow, baseItem, propertiesArr, url, setFilteredItems, setAllItems=null }) {

    const [input, setInput] = useState({ ...baseItem });

    function handleSubmit(e) {
        e.preventDefault();
        (async () => {
            try {
                debugger;
                const response = await fetch(`http://localhost:8080/api/${url}`, {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                    },
                    body: JSON.stringify(input)
                })
                if (!response.ok) {
                    throw response.statusText;
                }
                const data = await response.json();
                debugger;
                const response1 = await fetch(`http://localhost:8080/api/${url}/${data}`, {
                    method: 'GET',
                    headers: {
                        'Content-type': 'application/json'
                    }                })
                const po=await response1.json();
                debugger;
                console.log(po[0]);
                setFilteredItems(prev => {
                    prev.push(po[0]);
                    debugger;
                    console.log(prev);
                    return [...prev]
                })
                if (setAllItems) {
                    setAllItems(prev => {
                        prev.push(po);
                        return [...prev]
                    })
                }
                setIsAddWindowShow(false);
            }
            catch (e) {
                alert(`An error ${e} occurred. Please try again`)
            }
        })()
    }

    return (
        <div >
            <div >
                <p onClick={() => setIsAddWindowShow(false)}  >❌</p>
                <form onSubmit={handleSubmit}>
                    {propertiesArr.map((prop) => {
                        return (
                            <>
                                <label>{prop}</label>
                                <input
                                    value={input[prop]}
                                    onChange={(e) => setInput(prev => {
                                        let tempItem = { ...prev };
                                        tempItem[prop] = e.target.value;
                                        return tempItem;
                                    })}
                                    type="text"
                                    required
                                /><br />
                            </>
                        )
                    })}
                    <button type='submit'>Add</button>
                </form>
            </div>
        </div>
    )
}

export default AddWindow
import { React, useState} from 'react'

function AddWindow({ setIsAddWindowShow, baseItem, propertiesArr, url, setFilteredItems, setAllItems=null }) {

    const [input, setInput] = useState({ ...baseItem });

    function handleSubmit(e) {
        e.preventDefault();
        (async () => {
            try {
                const createResponse= await fetch(`http://localhost:8080/api/${url}`, {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                    },
                    body: JSON.stringify(input)
                })
                if (!createResponse.ok) {
                    throw createResponse.statusText;
                }
                const data = await createResponse.json();
                const getUpdatedObj = await fetch(`http://localhost:8080/api/${url}/${data}`, {
                    method: 'GET',
                    headers: {
                        'Content-type': 'application/json'
                    }                })
                const updatedObj=await getUpdatedObj.json();
                setFilteredItems(prev => {
                    prev.push(updatedObj[0]);
                    return [...prev]
                })
                if (setAllItems) {
                    setAllItems(prev => {
                        prev.push(updatedObj);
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
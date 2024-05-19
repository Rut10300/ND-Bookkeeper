export default async function temp() {
    try {
        const response = await fetch(`http://localhost:8080/customers`, {
            method: "GET",
            headers: {
                'Content-type': 'application/json'
            },
            mode: 'no-cors' // Set mode to 'no-cors' if CORS configuration is not possible
        });
        console.log('response1 ' + response.json());
        if (!response.ok) {
            console.log('response2 ' + response.json());
            console.log('ho no i am hear');
            return false;
            throw new Error(response.statusText);
        }
        console.log('response3 ' + response.json());
        const aba = await response.json();
        return aba;
    }


    catch (err) {
        throw new Error('ho myyyyyyyyyyy');
    }

}
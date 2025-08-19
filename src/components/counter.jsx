import { useState } from "react";


export default function Counter () {
const [count, setCount] = useState(0);

function updateCount () {
setCount (count + 1)

}


return ( 
<div>
<p> Klik: {count}</p>
<button onClick={updateCount}>hvor mange gange har du klikket</button>

</div>
);


}
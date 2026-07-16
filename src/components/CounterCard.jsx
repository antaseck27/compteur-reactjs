import { useState } from "react";


function CounterCard(){


const [count,setCount]=useState(0);



// augmenter

function increase(){

setCount(count+1);

}



// diminuer

function decrease(){

if(count>0){

setCount(count-1);

}

}



// reset

function reset(){

setCount(0);

}



return (

<div className="
bg-white
rounded-3xl
shadow-2xl
p-10
w-full
max-w-md
text-center
">


<div className="
text-7xl
font-bold
text-purple-600
mb-8
">

{count}

</div>



{

count===0 &&

<p className="
text-gray-500
mb-6
">

Le compteur est à zéro

</p>

}



{

count>0 &&

<p className="
text-green-500
font-semibold
mb-6
">

Compteur positif 🎉

</p>

}





<div className="
flex
justify-center
gap-4
">


<button

onClick={decrease}

className="
bg-red-500
text-white
w-14
h-14
rounded-full
text-3xl
hover:bg-red-600
transition
"

>

-

</button>





<button

onClick={reset}

className="
bg-gray-700
text-white
px-6
rounded-full
hover:bg-gray-800
transition
"

>

Reset

</button>





<button

onClick={increase}

className="
bg-green-500
text-white
w-14
h-14
rounded-full
text-3xl
hover:bg-green-600
transition
"

>

+

</button>


</div>



</div>


)


}


export default CounterCard;
interface Props{
    value:number;
}

export default function ConfidenceBar({value}:Props){

return(

<div>

<div className="flex justify-between mb-2">

<span>Confidence</span>

<span>{value}%</span>

</div>

<div className="w-full bg-gray-200 rounded-full h-4">

<div

className="bg-green-500 h-4 rounded-full"

style={{width:`${value}%`}}

>

</div>

</div>

</div>

)

}
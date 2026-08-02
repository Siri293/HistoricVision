import ConfidenceBar from "./ConfidenceBar";

export default function PredictionInfo(){

return(

<div className="space-y-4">

<h2 className="text-4xl font-bold">

Taj Mahal

</h2>

<ConfidenceBar value={99.3}/>

<div className="grid grid-cols-2 gap-4">

<div>

<b>Country</b>

<p>India</p>

</div>

<div>

<b>Architecture</b>

<p>Mughal</p>

</div>

<div>

<b>Dynasty</b>

<p>Mughal Empire</p>

</div>

<div>

<b>Built</b>

<p>1632</p>

</div>

</div>

</div>

)

}
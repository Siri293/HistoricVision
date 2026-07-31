import SectionCard from "../Common/SectionCard";
import type { PredictionResponse } from "../../types/prediction";

interface Props {
  prediction: PredictionResponse | null;
}

export default function MetadataCard({ prediction }: Props) {
  const metadata = prediction?.metadata;

  return (
    <SectionCard title="🏛 Monument Information">
      <div className="grid md:grid-cols-2 gap-5">

        <Info title="Country" value={metadata?.country} />
        <Info title="State" value={metadata?.state} />
        <Info title="City" value={metadata?.city} />
        <Info title="Builder" value={metadata?.builder} />
        <Info title="Year Built" value={metadata?.year_built} />
        <Info title="Architecture" value={metadata?.architecture} />
        <Info title="Religion" value={metadata?.religion} />
        <Info
          title="UNESCO"
          value={
            metadata
              ? metadata.unesco
                ? `Yes (${metadata.unesco_year})`
                : "No"
              : undefined
          }
        />
        <Info title="Opening Time" value={metadata?.opening_time} />
        <Info title="Closing Time" value={metadata?.closing_time} />
        <Info title="Closed On" value={metadata?.closed_on} />
        <Info title="Indian Entry Fee" value={metadata?.entry_fee_indian} />
        <Info title="Foreign Entry Fee" value={metadata?.entry_fee_foreigner} />
        <Info title="Visit Duration" value={metadata?.visit_duration} />
        <Info title="Best Time" value={metadata?.best_time} />
        <Info title="Nearest Airport" value={metadata?.nearest_airport} />
        <Info title="Nearest Station" value={metadata?.nearest_station} />

      </div>

      <div className="mt-8 space-y-6">

        <div className="bg-gray-50 rounded-xl p-5">
          <h3 className="font-semibold text-lg">Summary</h3>
          <p className="mt-2 text-gray-700">
            {metadata?.summary ?? "--"}
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-5">
          <h3 className="font-semibold text-lg">History</h3>
          <p className="mt-2 text-gray-700">
            {metadata?.history ?? "--"}
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-5">
          <h3 className="font-semibold text-lg">
            Interesting Facts
          </h3>

          <ul className="list-disc pl-6 mt-2 space-y-2">
            {metadata?.interesting_facts?.map((fact, index) => (
              <li key={index}>{fact}</li>
            )) ?? <li>--</li>}
          </ul>
        </div>

        <div className="bg-gray-50 rounded-xl p-5">
          <h3 className="font-semibold text-lg">
            Nearby Places
          </h3>

          <ul className="list-disc pl-6 mt-2 space-y-2">
            {metadata?.nearby_places?.map((place, index) => (
              <li key={index}>{place}</li>
            )) ?? <li>--</li>}
          </ul>
        </div>

      </div>
    </SectionCard>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value?: string;
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-5">
      <h3 className="font-semibold">{title}</h3>

      <p className="mt-2 text-gray-700">
        {value ?? "--"}
      </p>
    </div>
  );
}
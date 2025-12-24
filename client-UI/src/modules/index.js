import ItineraryForm from "./itinerary/view/ItineraryForm";
import ItineraryResult from "./itinerary/view/ItineraryResult";
import { useItineraryPresenter } from "./itinerary/presenter/useItineraryPresenter";

export default function ItineraryPage() {
  const presenter = useItineraryPresenter();

  return (
    <>
      <ItineraryForm
        form={presenter.form}
        onChange={presenter.updateField}
        onSubmit={presenter.submit}
        loading={presenter.loading}
      />

      <ItineraryResult 
        itinerary={presenter.itinerary} 
        accuracy={presenter.accuracy}
      />
    </>
  );
}

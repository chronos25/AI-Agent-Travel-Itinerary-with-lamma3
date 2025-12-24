import { useState } from "react";
import { getItinerary } from "../../../services/itineraryService";
import {
  emptyItineraryRequest,
  emptyItineraryResponse,
  emptyAccuracy
} from "../model/itineraryModel";

export function useItineraryPresenter() {
  const [form, setForm] = useState(emptyItineraryRequest);
  const [itinerary, setItinerary] = useState(emptyItineraryResponse);
  const [accuracy, setAccuracy] = useState(emptyAccuracy);
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const submit = async () => {
    setLoading(true);
    try {
      const result = await getItinerary(form);
      setItinerary(result.data);
      setAccuracy(null); // Accuracy disabled for now
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    itinerary,
    accuracy,
    loading,
    updateField,
    submit
  };
}

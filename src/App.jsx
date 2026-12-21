import { useState } from "react";
import { movies } from "./constants/Movies";
import { validateSurvey } from "./utils/validation";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

const movieOptions = movies.map((movie) => ({
  value: movie.title,
  label: `${movie.title} (${movie.year})`,
  description: `Director: ${movie.director}`,
}));

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateSurvey(formData);

    if (Object.keys(newErrors).length === 0) {
      setErrors({});
      setIsSubmitted(true);
    } else {
      setErrors(newErrors);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  const handleRestart = () => {
    handleReset();
    setIsSubmitted(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-lg">
        <h1 className="bg-linear-to-r from-purple-600 to-indigo-600 p-4 text-xl font-bold text-white">
          Movie Survey
        </h1>

        {isSubmitted ? (
          <SurveySummary formData={formData} onRestart={handleRestart} />
        ) : (
          <SurveyForm
            formData={formData}
            errors={errors}
            movieOptions={movieOptions}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}
import { Formik, Form, Field } from "formik";
import { useState } from "react";

export default function TranslationForm() {
  const [translated, setTranslated] = useState("");

  const handleTranslate = (values, { setSubmitting }) => {
    // Simulate translation (just reverse text for demo)
    setTranslated(values.text.split("").reverse().join(""));
    setSubmitting(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-96">
      <h2 className="text-xl font-bold mb-4">Translate Text</h2>

      <Formik
        initialValues={{ text: "" }}
        validate={(values) => {
          const errors = {};
          if (!values.text) {
            errors.text = "Please enter some text";
          }
          return errors;
        }}
        onSubmit={handleTranslate}
      >
        {({ isSubmitting }) => (
          <Form>
            <Field
              as="textarea"
              name="text"
              placeholder="Enter text..."
              className="border p-2 w-full rounded mb-3"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600"
            >
              {isSubmitting ? "Translating..." : "Translate"}
            </button>
          </Form>
        )}
      </Formik>

      {translated && (
        <div className="mt-4 p-2 bg-gray-100 rounded">
          <strong>Translated:</strong> {translated}
        </div>
      )}
    </div>
  );
}

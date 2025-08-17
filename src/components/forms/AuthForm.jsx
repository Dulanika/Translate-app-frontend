import { Formik, Form, Field, ErrorMessage } from "formik";

export default function AuthForm({ type, onSubmit }) {
  const isLogin = type === "login";

  const validate = (values) => {
    const errors = {};
    if (!values.email) {
      errors.email = "Email is required";
    }
    if (!values.password) {
      errors.password = "Password is required";
    } else if (values.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    if (!isLogin && !values.name) {
      errors.name = "Name is required";
    }
    return errors;
  };

  return (
    <Formik
      initialValues={{ email: "", password: "", name: "" }}
      validate={validate}
      onSubmit={onSubmit}
    >
      <Form className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-xl font-bold mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {!isLogin && (
          <div className="mb-3">
            <Field
              name="name"
              placeholder="Name"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>
        )}

        <div className="mb-3">
          <Field
            name="email"
            placeholder="Email"
            className="border p-2 w-full rounded"
          />
          <ErrorMessage
            name="email"
            component="div"
            className="text-red-500 text-sm"
          />
        </div>

        <div className="mb-3">
          <Field
            type="password"
            name="password"
            placeholder="Password"
            className="border p-2 w-full rounded"
          />
          <ErrorMessage
            name="password"
            component="div"
            className="text-red-500 text-sm"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </Form>
    </Formik>
  );
}

// import { Field, Form, Formik, type FormikHelpers } from 'formik';
// import styles from './SearchBar.module.css'
// import toast from 'react-hot-toast';
// import * as Yup from "yup";

// interface SearchBarProps {
//   onSubmit: (value: string) => void,
// }

// interface SearchBarValues {
//   query: string;
// }

// const initialValues: SearchBarValues = {
//   query: ""
// }

// export default function SearchBar({ onSubmit }: SearchBarProps) {
//   const SearchBarSchema = Yup.object().shape(
//     {
//       query: Yup.string().trim()
//     }
//   )

//   const handleSubmit = (
//     values: SearchBarValues,
//     actions: FormikHelpers<SearchBarValues>
//   ) => {
//     if (!values.query.trim()) {
//       toast.error("Please enter your search query.")
//       return
//     }
//     onSubmit(values.query)
//     actions.resetForm();
//   };

//   return (
//     <header className={styles.header}>
//       <div className={styles.container}>
//         <a
//           className={styles.link}
//           href="https://www.themoviedb.org/"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Powered by TMDB
//         </a>

//         <Formik validationSchema={SearchBarSchema} initialValues={initialValues} onSubmit={handleSubmit}>
//           <Form>
//             <Field
//               className={styles.input}
//               type="text"
//               name="query"
//               autoComplete="off"
//               placeholder="Search movies..."
//               autoFocus>
//             </Field>
//             <button className={styles.button} type="submit">
//               Search
//             </button>
//           </Form>
//         </Formik>
//       </div>
//     </header>
//   );
// }

import styles from "./SearchBar.module.css";
import toast from "react-hot-toast";

interface SearchBarProps {
  onSubmit: (value: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleSubmit = (formData: FormData) => {
    const query = (formData.get("query") as string)?.trim();

    if (!query) {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(query);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a
          className={styles.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>

        <form action={handleSubmit}>
          <input
            className={styles.input}
            type="text"
            name="query"
            autoComplete="off"
            placeholder="Search movies..."
            autoFocus
          />
          <button className={styles.button} type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}

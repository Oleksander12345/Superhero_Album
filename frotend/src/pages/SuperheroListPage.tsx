import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SuperheroGrid from "../features/Superhero/components/SuperheroGrid/SuperheroGrid";
import { useSuperheroes } from "../features/Superhero/hooks/useSuperheroes";
import styles from "./style.module.css";

const LIMIT = 5;

const SuperheroListPage = () => {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const { data, isLoading, isError } = useSuperheroes(page, LIMIT);
  console.log(data)

  if (isLoading) return <div className={styles.page}>Loading...</div>;
  if (isError || !data) return <div className={styles.page}>Error loading data</div>;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <SuperheroGrid items={data.items} />

        <div className={styles.pagination}>
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            Prev
          </button>

          <span>
            Page {data.page} / {data.totalPages}
          </span>

          <button onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages}>
            Next
          </button>
        </div>
      </div>

      <button
        className={styles.fab}
        onClick={() => navigate("/superheroes/new")}
        aria-label="Add superhero"
        title="Add superhero"
      >
        +
      </button>
    </div>
  );
};

export default SuperheroListPage;

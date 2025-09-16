import { useEffect, useState } from "react";
import SearchBar from "../SearchBar/SearchBar"
import { fetchMovies } from "../../services/movieService"
import type { Movie } from "../../types/movie";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from '../MovieModal/MovieModal'
import toast, { Toaster } from 'react-hot-toast';
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginate from 'react-paginate';
import css from "./App.module.css"

export default function App() {
  const [query, setQuery] = useState('');
  const showAlert = () => {
    toast.error("No movies found for your request.")
  }
  
  const openModal = (movie: Movie) => setSelectedMovie(movie);
  const closeModal = () => setSelectedMovie(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [page, setPage] = useState(1);
  
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['movies', query, page], 
    queryFn: () => fetchMovies(query, page),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const handleSearch = async (movie: string) => {
    setQuery(movie);
    setPage(1);
  }


  const totalPages = data?.total_pages ?? 0;

  useEffect(() => {
  if (query && !isLoading && !isError && data?.results.length === 0) {
    showAlert();
  }
}, [query, isLoading, isError, data]);

    return (
      <>
        <Toaster toastOptions={{
        duration: 3000,
        removeDelay: 1000,

}}  />
        <SearchBar onSubmit={handleSearch} />
        {isSuccess && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"

        />
      )}
        {isLoading && <Loader/>}
        {isError && <ErrorMessage />}
        {data?.results && data.results.length > 0 && <MovieGrid onSelect={openModal} movies={data.results}/>}
        {selectedMovie && <MovieModal movie={selectedMovie} onClose={closeModal} />}
      </>
    )
}
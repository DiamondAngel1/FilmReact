import { useState, useEffect } from "react";
import axiosInstance from "./api/axiosInstance";
import "./App.css";

const myKey = "47ff3986";

function App() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchMovies("hello");
    }, []);

    const fetchMovies = async (search) => {
        setError("");
        setMovies([]);
        try {
            const response = await axiosInstance.get("", {
                params: {
                    apikey: myKey,
                    s: search
                }
            });

            if (response.data.Response === "False") {
                setError("Фільм не знайдено");
                return;
            }

            setMovies(response.data.Search);
        } catch (err) {
            setError("Помилка при запиті");
            console.error(err);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim() === ""){
            return;
        }
        fetchMovies(query);
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                Пошук фільмів
            </h1>
            <form onSubmit={handleSearch} className="mb-8">
                <label htmlFor="search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Пошук</label>
                <div className="relative">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg
                            className="w-4 h-4 text-gray-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 20"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                            />
                        </svg>
                    </div>
                    <input
                        type="search"
                        id="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400"
                        placeholder="Введіть назву фільму"
                        required
                    />
                    <button
                        type="submit"
                        className="text-white absolute end-2.5 bottom-2.5 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2"
                    >
                        Пошук
                    </button>
                </div>
            </form>

            {error && <p className="text-red-600 text-center">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {movies.map((movie) => (
                    <div key={movie.imdbID} className="bg-white border p-4 rounded shadow">
                        <img
                            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x220?text=No+Image"}
                            alt={movie.Title}
                            className="mb-3 w-full h-auto"
                        />
                        <h2 className="text-lg font-semibold">{movie.Title}</h2>
                        <p className="text-gray-600">Рік: {movie.Year}</p>
                        <p className="text-gray-500 text-sm">Тип: {movie.Type}</p>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
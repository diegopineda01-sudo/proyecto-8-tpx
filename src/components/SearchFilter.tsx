import { useRef } from "react";
import "../Styles/SearchFilter.css";

type SearchFilterProps = {
    setSearch: (value: string) => void;
};

export default function SearchFilter({ setSearch }: SearchFilterProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = () => {
        if (inputRef.current) {
            setSearch(inputRef.current.value);
        }
    };

    return (
        <div className="search-filter">
            <input
                type="text"
                ref={inputRef}
                placeholder="Find a task"
                className="inputFilter"
            />
            <button onClick={handleChange} className="button1">
                Filter
            </button>
        </div>
    );
}

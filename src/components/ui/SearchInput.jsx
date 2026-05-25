import { IconSearch } from "./Icons";

export function SearchInput({ placeholder = "Search", ...props }) {
  function onSearch(event) {
    event.preventDefault();
  }

  return (
    <form className="search" onSubmit={onSearch}>
      <IconSearch className="search__icon" />
      <input
        name="search"
        type="search"
        className="search__input"
        placeholder={placeholder}
        {...props}
      />
    </form>
  );
}

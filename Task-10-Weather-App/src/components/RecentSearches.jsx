function RecentSearches({
  searches,
  onSearch,
}) {
  return (
    <div className="recent-searches">

      <h3>
        Recent Searches
      </h3>

      <div className="history">

        {searches.map((city, index) => (
          <button
            key={index}
            onClick={() => onSearch(city)}
          >
            {city}
          </button>
        ))}

      </div>

    </div>
  );
}

export default RecentSearches;
const RatingStars = ({ value = 0, onChange, readonly = false }) => {
    return (
        <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    key={n}
                    type="button"
                    onClick={() => !readonly && onChange && onChange(n)}
                    className={`text-xl ${n <= value ? "text-yellow-400" : "text-gray-300"}`}
                    aria-label={`${n} star`}
                >
                    ★
                </button>
            ))}
        </div>
    );
}
export default RatingStars;
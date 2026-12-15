interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const handleNextPage = () => {
    onPageChange(Math.min(currentPage + 1, totalPages));
  };

  const handlePreviousPage = () => {
    onPageChange(Math.max(currentPage - 1, 1));
  };

  return (
    <div className="flex justify-center items-center my-4">
      <button
        className="rounded-lg text-midnight font-semibold px-4 py-2 m-2 bg-gold hover:bg-champagne cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        onClick={handlePreviousPage}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button
        className="rounded-lg text-midnight font-semibold px-4 py-2 m-2 bg-gold hover:bg-champagne cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
